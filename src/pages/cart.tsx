import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Trash2, Plus, Minus, ShoppingCart } from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

const STORAGE_KEY = "cartItems";

const Cart: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setCartItems(JSON.parse(raw));
      } catch (e) {
        console.error("Failed to parse cart from localStorage", e);
        setCartItems([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const total = useMemo(() => cartItems.reduce((s, i) => s + i.price * i.quantity, 0), [cartItems]);

  const changeQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((it) => (it.id === id ? { ...it, quantity: Math.max(1, it.quantity + delta) } : it))
        .filter((it) => it.quantity > 0),
    );
  };

  const removeItem = (id: string) => {
    setCartItems((prev) => prev.filter((it) => it.id !== id));
    toast({ title: "Removed", description: "Item removed from cart." });
  };

  const clearCart = () => {
    setCartItems([]);
    toast({ title: "Cleared", description: "Cart cleared." });
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4">
        <Card className="max-w-xl w-full text-center">
          <CardHeader>
            <CardTitle>Your cart is empty</CardTitle>
            <p className="text-sm text-muted-foreground">Add affiliate products to your cart to proceed.</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center">
              <Button asChild>
                <Link to="/products" className="flex items-center gap-2">
                  <ShoppingCart /> Continue shopping
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Your Cart</h1>
          <div className="flex items-center gap-2">
            <Badge className="bg-muted text-muted-foreground">{cartItems.length} items</Badge>
            <Button variant="outline" onClick={clearCart} size="sm">
              <Trash2 size={14} className="mr-2" /> Clear
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id} className="flex items-center gap-4">
                <img
                  src={item.image || "https://via.placeholder.com/120"}
                  alt={item.name}
                  className="w-28 h-20 object-cover rounded-md"
                />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                    </div>
                    <div className="text-right font-semibold">${(item.price * item.quantity).toFixed(2)}</div>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <Button size="sm" variant="outline" onClick={() => changeQuantity(item.id, -1)}>
                      <Minus size={14} />
                    </Button>
                    <div className="px-4">{item.quantity}</div>
                    <Button size="sm" variant="outline" onClick={() => changeQuantity(item.id, 1)}>
                      <Plus size={14} />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)} className="ml-4">
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <aside className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-muted-foreground">Shipping</span>
                  <span className="font-semibold">Calculated at checkout</span>
                </div>

                <div className="space-y-2">
                  <Button asChild className="w-full">
                    <Link to="/checkout">Proceed to Checkout</Link>
                  </Button>
                  <Button variant="outline" asChild className="w-full">
                    <Link to="/products">Continue Shopping</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Cart;
