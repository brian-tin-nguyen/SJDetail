import os
import stripe
from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()

stripe.api_key = os.getenv("STRIPE_SECRET_KEY")

FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:3000")
WEBHOOK_SECRET = os.getenv("STRIPE_WEBHOOK_SECRET", "")
DEPOSIT_AMOUNT_CENTS = int(os.getenv("DEPOSIT_AMOUNT_CENTS", "5000"))
CURRENCY = os.getenv("STRIPE_CURRENCY", "usd")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"ok": True}

@app.post("/payments/create-checkout-session")
async def create_checkout_session(payload: dict):
    """
    Called by Next.js after Calendly booking.
    We create a Stripe Checkout session for the deposit.
    """
    # Optional: metadata to connect payment to booking
    # If you pass calendly details from the frontend, store them here.
    calendly_event_uri = payload.get("calendly_event_uri", "")
    customer_email = payload.get("email", "")
    package_name = payload.get("package", "Deposit")

    try:
        session = stripe.checkout.Session.create(
            mode="payment",
            payment_method_types=["card"],
            customer_email=customer_email if customer_email else None,
            line_items=[
                {
                    "price_data": {
                        "currency": CURRENCY,
                        "product_data": {"name": "SJDetail Deposit"},
                        "unit_amount": DEPOSIT_AMOUNT_CENTS,
                    },
                    "quantity": 1,
                }
            ],
            success_url=f"{FRONTEND_URL}/payment/success?session_id={{CHECKOUT_SESSION_ID}}",
            cancel_url=f"{FRONTEND_URL}/payment/cancel",
            metadata={
                "calendly_event_uri": calendly_event_uri,
                "package": package_name,
            },
        )
        return {"url": session.url}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.post("/webhooks/stripe")
async def stripe_webhook(request: Request):
    """
    Stripe will POST events here. We verify signature and react to payment completion.
    """
    payload = await request.body()
    sig_header = request.headers.get("stripe-signature")

    if not WEBHOOK_SECRET:
        raise HTTPException(status_code=500, detail="Missing STRIPE_WEBHOOK_SECRET")

    try:
        event = stripe.Webhook.construct_event(
            payload=payload,
            sig_header=sig_header,
            secret=WEBHOOK_SECRET,
        )
    except stripe.error.SignatureVerificationError:
        raise HTTPException(status_code=400, detail="Invalid signature")
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid payload")

    # Handle the important event
    if event["type"] == "checkout.session.completed":
        session = event["data"]["object"]
        # No DB for now: just log it.
        print("Payment completed:", {
            "id": session.get("id"),
            "email": session.get("customer_details", {}).get("email"),
            "amount_total": session.get("amount_total"),
            "metadata": session.get("metadata"),
        })

    return {"received": True}
