import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

function loadRazorpayScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if ((window as any).Razorpay) return resolve();
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Razorpay SDK"));
    document.body.appendChild(script);
  });
}

const Checkout: React.FC = () => {
  const { items, getTotal, clearCart } = useCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const { toast } = useToast();
  const navigate = useNavigate();

  const total = getTotal();

  const { user } = useAuth();

  const placeOrder = async () => {
    if (!name || !email || !address) {
      toast({ title: "Missing information", description: "Please fill in name, email and address." });
      return;
    }

    try {
      // create order on server
      const res = await fetch(`${API_BASE}/api/payments/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total, currency: "INR" }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Failed to create payment order");
      }

      const { order, key_id } = await res.json();

      await loadRazorpayScript();

      const options = {
        key: key_id,
        amount: order.amount,
        currency: order.currency,
        name: "Link Kart",
        description: `Order #${order.id}`,
        order_id: order.id,
        handler: function (response: any) {
          // payment successful
          toast({ title: "Payment successful", description: "Thank you for your purchase!" });
          clearCart();
          navigate("/");
        },
        prefill: {
          name: name || user?.name || "",
          email: email || user?.email || "",
        },
        theme: {
          color: "#0ea5a4",
        },
      } as any;

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (e: any) {
      console.error(e);
      toast({ title: "Payment failed", description: e?.message || String(e), variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Shipping Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Full name</label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Address</label>
                  <Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street, City, ZIP" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Payment</label>
                  <div className="text-sm text-muted-foreground">We currently support external affiliate checkout. Use the merchant link on product pages.</div>
                </div>
                <div className="pt-2">
                  <Button size="lg" className="w-full" onClick={placeOrder}>
                    Place Order
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <aside className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {items.length === 0 ? (
                    <div className="text-sm text-muted-foreground">Your cart is empty.</div>
                  ) : (
                    items.map((it) => (
                      <div key={it.id} className="flex justify-between items-center">
                        <div>
                          <div className="font-medium">{it.name}</div>
                          <div className="text-sm text-muted-foreground">{it.quantity} × ${it.price.toFixed(2)}</div>
                        </div>
                        <div className="font-semibold">${(it.price * it.quantity).toFixed(2)}</div>
                      </div>
                    ))
                  )}
                </div>

                <div className="mt-4 border-t pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Subtotal</span>
                    <span className="font-semibold">${total.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
