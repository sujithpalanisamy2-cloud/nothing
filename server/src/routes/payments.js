import express from "express";
import Razorpay from "razorpay";
import crypto from "crypto";
import Order from "../models/Order.js";

const router = express.Router();

if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  console.warn("Razorpay keys not set. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env to enable payments.");
}

let instance = null;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  instance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
} else {
  console.warn("Razorpay keys not set. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env to enable payments.");
}

// create order
router.post("/create-order", async (req, res) => {
  const { amount, currency = "INR", receipt } = req.body;
  if (!amount || Number(amount) <= 0) return res.status(400).json({ message: "Invalid amount" });

  if (!instance) {
    return res.status(500).json({ message: "Razorpay keys not configured on server. Please set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in server/.env." });
  }

  try {
    const options = {
      amount: Math.round(Number(amount) * 100), // convert to paise
      currency,
      receipt: receipt || `rcpt_${Date.now()}`,
      payment_capture: 1, // auto-capture
      notes: req.body.notes || {},
    };

  const order = await instance.orders.create(options);

    // persist minimal order record
    try {
      await Order.create({
        razorpay_order_id: order.id,
        amount: order.amount,
        currency: order.currency,
        status: "created",
        notes: options.notes,
      });
    } catch (err) {
      // don't fail the request if order save fails, but log it
      console.error("Failed to save order to DB", err);
    }

    return res.json({ order, key_id: process.env.RAZORPAY_KEY_ID });
  } catch (e) {
    console.error("Failed to create Razorpay order", e);
    return res.status(500).json({ message: "Failed to create order" });
  }
});

// verify payment signature and update order
router.post("/verify", async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const generated_signature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "")
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    if (generated_signature !== razorpay_signature) {
      return res.status(400).json({ valid: false, message: "Invalid signature" });
    }

    // mark order as paid
    const order = await Order.findOneAndUpdate(
      { razorpay_order_id },
      { razorpay_payment_id, razorpay_signature, status: "paid" },
      { new: true },
    );

    return res.json({ valid: true, order });
  } catch (e) {
    console.error("Failed to verify payment", e);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;
