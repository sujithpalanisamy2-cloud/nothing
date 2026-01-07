Link Kart - minimal backend

This folder contains a small Express + MongoDB server for authentication (register/login/profile).

Quick start

- Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
- Install dependencies and run in dev:

```powershell
cd server
npm install
npm run dev
```

API
- POST /api/auth/register { name, email, password }
- POST /api/auth/login { email, password } -> returns { token, user }
- GET /api/auth/profile (Authorization: Bearer <token>)

Payments
- POST /api/payments/create-order { amount } -> creates Razorpay order (server uses RAZORPAY_KEY_ID/SECRET)

Verification
- POST /api/payments/verify { razorpay_order_id, razorpay_payment_id, razorpay_signature } -> validates signature and marks order as paid

Test notes
- Use Razorpay test keys (`rzp_test_...`) and test card numbers (for example: `4111 1111 1111 1111`, any valid future expiry, CVV `123`).


Notes
- This is a minimal implementation for local development and should not be used in production without proper security hardening.
