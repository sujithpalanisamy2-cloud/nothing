import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    razorpay_order_id: { type: String, required: true, unique: true },
    razorpay_payment_id: { type: String },
    razorpay_signature: { type: String },
    amount: { type: Number, required: true },
    currency: { type: String, default: "INR" },
    status: { type: String, default: "created" },
    notes: { type: Object },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
