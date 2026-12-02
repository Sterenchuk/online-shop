import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import Stripe from 'stripe';
import { OrdersModule } from '../src/orders/orders.module';
import { DatabaseService } from '../src/database/database.service';

/**
 * This test does NOT call the real Stripe API. It signs a fake event body
 * locally with Stripe's own test-signature helper, using the same
 * STRIPE_WEBHOOK_SECRET the running app checks against. That proves two
 * real things end to end: (1) the signature-verification code path accepts
 * a correctly signed payload and rejects a bad one, and (2) handling the
 * event actually writes the new order status to a real Postgres database.
 *
 * Skipped unless TEST_DATABASE_URL is set — same gating as
 * database.e2e-spec.ts, so `npm run test` never needs a database.
 */
const databaseUrl = process.env.TEST_DATABASE_URL;
const databaseSuite = databaseUrl ? describe : describe.skip;

const WEBHOOK_SECRET = 'whsec_test_e2e_secret';

function signPayload(payload: string) {
  return Stripe.webhooks.generateTestHeaderString({
    payload,
    secret: WEBHOOK_SECRET,
  });
}

databaseSuite('Orders Stripe webhook (controller → service → repository → database)', () => {
  let app: INestApplication;
  let db: DatabaseService;
  let userId: string;
  let orderId: string;

  beforeAll(async () => {
    process.env.DATABASE_URL = databaseUrl;
    process.env.STRIPE_WEBHOOK_SECRET = WEBHOOK_SECRET;

    const module = await Test.createTestingModule({
      imports: [OrdersModule],
    }).compile();

    app = module.createNestApplication({ rawBody: true });
    app.setGlobalPrefix('shop');
    await app.init();

    db = app.get(DatabaseService);

    const suffix = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const user = await db.user.create({
      data: {
        email: `webhook-e2e-${suffix}@example.com`,
        password: 'not-a-real-hash',
        name: 'Webhook E2E User',
      },
    });
    userId = user.id;

    const order = await db.order.create({
      data: {
        userId,
        status: 'PENDING',
        totalAmount: 1999,
        fullName: 'Webhook E2E User',
        address: '1 Test Street',
        city: 'Testville',
        country: 'Testland',
        postalCode: '00000',
      },
    });
    orderId = order.id;
  });

  afterAll(async () => {
    if (orderId) await db.order.delete({ where: { id: orderId } }).catch(() => undefined);
    if (userId) await db.user.delete({ where: { id: userId } }).catch(() => undefined);
    if (app) await app.close();
  });

  it('confirms the order when a correctly signed payment_intent.succeeded event arrives', async () => {
    const payload = JSON.stringify({
      id: 'evt_test_succeeded',
      object: 'event',
      type: 'payment_intent.succeeded',
      data: {
        object: {
          id: 'pi_test_123',
          object: 'payment_intent',
          metadata: { orderId },
        },
      },
    });
    const signature = signPayload(payload);

    const response = await request(app.getHttpServer())
      .post('/shop/orders/webhook')
      .set('Content-Type', 'application/json')
      .set('stripe-signature', signature)
      .send(payload);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ data: null, success: true });

    const updated = await db.order.findUnique({ where: { id: orderId } });
    expect(updated?.status).toBe('CONFIRMED');
  });

  it('rejects an event with an invalid signature and leaves the order untouched', async () => {
    const payload = JSON.stringify({
      id: 'evt_test_tampered',
      object: 'event',
      type: 'payment_intent.succeeded',
      data: {
        object: {
          id: 'pi_test_456',
          object: 'payment_intent',
          metadata: { orderId },
        },
      },
    });

    const response = await request(app.getHttpServer())
      .post('/shop/orders/webhook')
      .set('Content-Type', 'application/json')
      .set('stripe-signature', 't=1,v1=not_a_real_signature')
      .send(payload);

    expect(response.status).toBe(400);

    const unchanged = await db.order.findUnique({ where: { id: orderId } });
    expect(unchanged?.status).toBe('CONFIRMED'); // unchanged from the previous test
  });
});
