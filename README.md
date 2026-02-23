# 🛒 Online Shop

Full‑stack eCommerce application built during my internship at **Onix**.

This project includes:

- 🔐 Authentication (JWT + Cookies)
- 🛍 Product & Order Management
- 💳 Stripe Payment Integration
- 📧 Email Service (SMTP)
- 📄 Swagger API Documentation
- 🐳 Docker Support (WIP)

---

# 🚀 Getting Started

## 1️⃣ Clone Repository

```bash
git clone <your-repository-url>
cd online-shop
```

## 2️⃣ Install Dependencies

```bash
npm install
```

## 3️⃣ Setup Environment Variables

Create a `.env` file in the project root and configure it (see full documentation below).

## 4️⃣ Run Application

```bash
npm run start
```

Backend will run on:

```
http://localhost:3000
```

---

# 📚 API Documentation (Swagger)

After starting the server, Swagger documentation is available at:

```
http://localhost:3000/shop-api/docs
```

This provides:

- All available endpoints
- Request/response schemas
- Authentication testing
- Live API interaction

---

# 🐳 Docker Setup (Work in Progress)

```bash
docker compose up --build
```

---

# 🌍 Try It Online

Add deployment link here when available.

Example:

```
https://your-domain.com
```

---

# ⚙️ Environment Variables

This project uses environment variables to configure behavior across development, testing, and production environments.

Create a `.env` file in the root of the project.

---

# 🖥 Server Configuration

## PORT

Port where backend server runs.

Example:

```
PORT=3000
```

## HOST

Server host binding.

Examples:

```
HOST=localhost
HOST=0.0.0.0
```

## NODE_ENV

Application environment.

```
NODE_ENV=development
NODE_ENV=production
NODE_ENV=test
```

## COOKIE_DOMAIN

Domain used for authentication cookies.

```
COOKIE_DOMAIN=localhost
COOKIE_DOMAIN=.yourdomain.com
```

---

# 🔐 Authentication (JWT)

## JWT_ACCESS_SECRET

Secret for signing access tokens.

## JWT_REFRESH_SECRET

Secret for signing refresh tokens.

## JWT_ACCESS_EXPIRATION

Access token lifetime.

```
JWT_ACCESS_EXPIRATION=15m
```

## JWT_REFRESH_EXPIRATION

Refresh token lifetime.

```
JWT_REFRESH_EXPIRATION=7d
```

---

# 📧 Mail Service (SMTP)

Used for:

- Email verification
- Password reset
- Notifications

## Required Variables

```
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
```

## 🔧 How to Setup Mail Service (Gmail Example)

### 1️⃣ Enable App Passwords

- Go to Google Account → Security
- Enable 2‑Factor Authentication
- Generate an **App Password**

### 2️⃣ Configure .env

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

⚠️ Never commit real credentials.

For production, consider using:

- SendGrid
- Mailgun
- AWS SES

---

# 💳 Stripe Payment Integration

Used for processing card payments.

## Required Variables

```
STRIPE_SECRET_KEY=
STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
```

## 🔧 How to Setup Stripe

### 1️⃣ Create Account

- Register at [https://stripe.com](https://stripe.com)

### 2️⃣ Get API Keys

Dashboard → Developers → API Keys

You will get:

- `pk_test_...` → Publishable key (frontend)
- `sk_test_...` → Secret key (backend)

### 3️⃣ Configure Webhook

1. Go to Developers → Webhooks
2. Add endpoint:

```
http://localhost:3000/shop-api/webhooks/stripe
```

3. Select events like:

- payment_intent.succeeded
- payment_intent.payment_failed

4. Copy the generated webhook secret:

```
STRIPE_WEBHOOK_SECRET=whsec_...
```

## 🧪 Stripe Test Cards

Successful payment:

```
4242424242424242
```

Failed payment:

```
4000000000000002
```

⚠️ These work only in test mode.

---

# 👤 Init / Seeding Configuration

Used for automatic admin/test user creation.

```
ADMIN_PASSWORD=
TEST_USER_PASSWORD=
TEST_SUCCESS_CARD=
TEST_FAIL_CARD=
```

---

# 🗄 Database

## DATABASE_URL

PostgreSQL connection string.

Example:

```
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
```

Make sure PostgreSQL is running before starting the server.

---

# 🌐 Frontend Integration

## CLIENT_URL

Frontend base URL (used for CORS and redirects).

```
CLIENT_URL=http://localhost:3001
```

## NEXT_PUBLIC_API_URL

Public API URL for frontend.

```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Must start with `NEXT_PUBLIC_` to be exposed to browser.

---

# 🔒 Security Best Practices

- Never commit `.env` files.
- Use different secrets for production.
- Rotate JWT and Stripe secrets if compromised.
- Use HTTPS in production.
- Store secrets in secure vaults (e.g., Docker secrets, CI/CD variables).

---

# 🧾 Example .env Template

```
BE_PORT=3000
BE_HOST=localhost

JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
JWT_ACCESS_EXPIRATION=15m
JWT_REFRESH_EXPIRATION=7d

NODE_ENV=development
COOKIE_DOMAIN=localhost

# MAIL SERVICE
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=

# PAYMENT SERVICE
STRIPE_SECRET_KEY=
STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=

# INIT SERVICE
ADMIN_PASSWORD=
TEST_USER_PASSWORD=
TEST_SUCCESS_CARD=4242424242424242
TEST_FAIL_CARD=4000000000000002

# DATABASE
DATABASE_URL=

CLIENT_URL=http://localhost:3001
NEXT_PUBLIC_API_URL=http://localhost:3000
```

---

✅ Project is ready for local development.

If you deploy it, remember to update:

- CLIENT_URL
- NEXT_PUBLIC_API_URL
- COOKIE_DOMAIN
- Stripe webhook endpoint
