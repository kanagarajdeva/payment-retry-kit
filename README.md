![Node.js CI](https://github.com/kanagarajdeva/payment-retry-kit/actions/workflows/test.yml/badge.svg)

# payment-retry-kit

A zero-dependency utility for resilient retry logic with exponential backoff, specifically tailored for payment APIs.

## Why use this?
When a payment API (like Stripe, PayPal, or Adyen) fails with a `500 Server Error` or a `429 Too Many Requests`, your server shouldn't just give up. It should wait and try again.

But you shouldn't retry a `400 Bad Request` (like a declined credit card), because retrying will just fail again.

## Install
```bash
npm install payment-retry-kit
