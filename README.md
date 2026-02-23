# 🛒 Online Shop

Full‑stack eCommerce application built during my internship at **Onix**.

This project includes:

- 🔐 Authentication (JWT + Cookies)
- 🛍 Product & Order Management
- 💳 Stripe Payment Integration
- 📧 Email Service (SMTP)
- 📄 Swagger API Documentation
- 🐳 Docker Support

---

# 🚀 Getting Started

## Option A — Docker (Recommended)

The fastest way to get everything running locally. Docker will start the backend, frontend, and a PostgreSQL database automatically.

### 1️⃣ Clone Repository

```bash
git clone https://github.com/Sterenchuk/online-shop.git
cd online-shop
```

### 2️⃣ Create `.env` File

Copy the template at the bottom of this README into a `.env` file in the project root and fill in the required values (see each section below for guidance).

### 3️⃣ Start All Services

```bash
docker compose up --build
```

This starts:

- **PostgreSQL** on port `5432`
- **Backend** on `http://localhost:3000`
- **Frontend** on `http://localhost:3001`

### 4️⃣ Seed the Database

Run the Prisma seed inside the running backend container:

```bash
docker exec -it backend npx prisma db seed
```

This creates an admin user, a test user, and sample products using the credentials defined in seed/data/users.data for email and passsword Password123!. (.env not works there)

### 5️⃣ Set Up Stripe CLI (Webhook Forwarding)

Stripe webhooks need to be forwarded to your local backend while developing. Install the Stripe CLI and run:

```bash
# Install (macOS)
brew install stripe/stripe-cli/stripe

# Install (Linux / Windows — see https://stripe.com/docs/stripe-cli)

# Log in once
stripe login

# Forward events to your local backend
stripe listen --forward-to http://localhost:3000/shop-api/webhooks/stripe
```

The CLI will print a webhook signing secret like `whsec_...`. Copy it into your `.env`:

```
STRIPE_WEBHOOK_SECRET=whsec_...
```

Restart the backend after adding this value (`docker compose restart backend`).

---

## Option B — Manual (Without Docker)

### 1️⃣ Clone & Install

```bash
git clone https://github.com/Sterenchuk/online-shop.git
cd online-shop
npm install
```

### 2️⃣ Setup Environment Variables

Create a `.env` file and fill it in (see template below).

### 3️⃣ Run PostgreSQL

Make sure a PostgreSQL instance is running and that `DATABASE_URL` in your `.env` points to it. (I used Neon before but use smaller seeds in prev versions)

### 4️⃣ Run the App

```bash
npm run start
```

Backend runs on `http://localhost:3000`.

---

# 📚 API Documentation (Swagger)

After starting the server, Swagger docs are at:

```
http://localhost:3000/shop-api/docs
```

---

# ⚙️ Environment Variables

Create a `.env` in the project root. Every section below explains what each variable does.

---

## 🖥 Server

```
BE_PORT=3000
BE_HOST=localhost
NODE_ENV=development
COOKIE_DOMAIN=localhost
```

---

## 🔐 Authentication (JWT)

```
JWT_ACCESS_SECRET=your-access-secret
JWT_REFRESH_SECRET=your-refresh-secret
JWT_ACCESS_EXPIRATION=15m
JWT_REFRESH_EXPIRATION=7d
```

---

## 🗄 Database (PostgreSQL)

### Local / Manual

```
DATABASE_URL=postgresql://user:password@localhost:5432/online_shop
```

### Docker

When using `docker compose`, PostgreSQL runs as a service named `postgres`. Use:

```
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/online_shop

POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=online_shop
```

The `POSTGRES_*` variables are picked up by the official `postgres` Docker image to initialise the database on first start.

---

## 📧 Mail Service (SMTP)

Used for email verification, password reset, and order notifications.

### Gmail (recommended for local dev)

1. Go to **Google Account → Security**
2. Enable **2-Factor Authentication**
3. Go to **App Passwords** and generate one for "Mail"

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-char-app-password
```

### Mailtrap (zero-config local testing — no real emails sent)

Sign up free at [mailtrap.io](https://mailtrap.io), create an inbox, and copy the SMTP credentials:

```
SMTP_HOST=sandbox.smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USER=<mailtrap-user>
SMTP_PASS=<mailtrap-pass>
```

---

## 💳 Stripe Payment Integration

### 1️⃣ Create a Stripe Account

Register at [https://stripe.com](https://stripe.com).

### 2️⃣ Get API Keys

**Dashboard → Developers → API Keys**

```
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### 3️⃣ Webhook Secret (Stripe CLI)

Run the Stripe CLI listener (see Docker step 5 above) and paste the printed secret:

```
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 🧪 Test Cards

| Scenario           | Card Number           |
| ------------------ | --------------------- |
| Successful payment | `4242 4242 4242 4242` |
| Failed payment     | `4000 0000 0000 0002` |

Use any future expiry date and any 3-digit CVC. These only work in test mode.

---

## 👤 Seeding / Init

```
ADMIN_PASSWORD=your-admin-password
TEST_USER_PASSWORD=your-test-user-password
TEST_SUCCESS_CARD=4242424242424242
TEST_FAIL_CARD=4000000000000002
```

---

## 🌐 Frontend Integration

```
CLIENT_URL=http://localhost:3001
NEXT_PUBLIC_API_URL=http://localhost:3000
```

---

# 🧾 Full `.env` Template

```env
# SERVER
BE_PORT=3000
BE_HOST=localhost
NODE_ENV=development
COOKIE_DOMAIN=localhost

# AUTH
JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
JWT_ACCESS_EXPIRATION=15m
JWT_REFRESH_EXPIRATION=7d

# DATABASE
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/online_shop
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=online_shop

# MAIL SERVICE (Gmail example — swap for Mailtrap in local dev)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=

# PAYMENT SERVICE
STRIPE_SECRET_KEY=
STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=

# SEEDING
ADMIN_PASSWORD=
TEST_USER_PASSWORD=
TEST_SUCCESS_CARD=4242424242424242
TEST_FAIL_CARD=4000000000000002

# FRONTEND
CLIENT_URL=http://localhost:3001
NEXT_PUBLIC_API_URL=http://localhost:3000
```

---

# 🌍 Deployment

When deploying, remember to update:

- `CLIENT_URL`
- `NEXT_PUBLIC_API_URL`
- `COOKIE_DOMAIN`
- Stripe webhook endpoint in the Stripe Dashboard
