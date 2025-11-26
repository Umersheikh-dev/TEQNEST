import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useCart } from "@/lib/cartContext";
import { Trash2, Plus, Minus, ShoppingCart } from "lucide-react";
import { Link } from "wouter";

export default function Cart() {
  const { items, removeFromCart, updateQuantity, getSubtotal, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-[#0a1628]">
        <Header />
        <main className="flex-1">
          <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold text-white mb-8" data-testid="heading-cart">Shopping Cart</h1>
            
            <Card className="bg-[#0d2847] border-cyan-500/20 p-12 text-center">
              <ShoppingCart className="h-16 w-16 text-cyan-400 mx-auto mb-4 opacity-50" />
              <p className="text-gray-300 text-lg mb-6">Your cart is empty</p>
              <Link href="/">
                <Button className="bg-cyan-500 hover:bg-cyan-600" data-testid="button-continue-shopping">
                  Continue Shopping
                </Button>
              </Link>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const subtotal = getSubtotal();
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen flex flex-col bg-[#0a1628]">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold text-white mb-12" data-testid="heading-cart">Shopping Cart</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <Card className="bg-[#0d2847] border-cyan-500/20 overflow-hidden">
                <div className="divide-y divide-cyan-500/20">
                  {items.map((item) => (
                    <div key={item.id} className="p-6 flex gap-4" data-testid={`cart-item-${item.id}`}>
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-24 h-24 object-cover rounded"
                        data-testid={`img-cart-item-${item.id}`}
                      />
                      
                      <div className="flex-1">
                        <h3 className="font-semibold text-white mb-2" data-testid={`text-title-${item.id}`}>
                          {item.title}
                        </h3>
                        <p className="text-cyan-400 font-bold" data-testid={`text-price-${item.id}`}>
                          ₨ {item.price.toLocaleString()}
                        </p>
                      </div>

                      <div className="flex flex-col gap-3 items-end">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-400 hover:text-red-300 transition-colors"
                          data-testid={`button-remove-${item.id}`}
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>

                        <div className="flex items-center gap-2 border border-cyan-500/30 rounded">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:bg-cyan-500/20"
                            data-testid={`button-decrease-${item.id}`}
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                            className="w-10 text-center bg-transparent text-white"
                            data-testid={`input-quantity-${item.id}`}
                            min="1"
                          />
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-cyan-500/20"
                            data-testid={`button-increase-${item.id}`}
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>

                        <p className="text-white font-semibold" data-testid={`text-subtotal-${item.id}`}>
                          ₨ {(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <div className="mt-4 flex gap-4">
                <Link href="/">
                  <Button variant="outline" data-testid="button-continue-shopping">
                    Continue Shopping
                  </Button>
                </Link>
                <Button 
                  variant="destructive" 
                  onClick={clearCart}
                  data-testid="button-clear-cart"
                >
                  Clear Cart
                </Button>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="bg-[#0d2847] border-cyan-500/20 p-6 sticky top-4">
                <h2 className="text-xl font-bold text-white mb-6" data-testid="heading-summary">Order Summary</h2>

                <div className="space-y-4 border-b border-cyan-500/20 pb-6 mb-6">
                  <div className="flex justify-between text-gray-300">
                    <span>Subtotal ({items.length} items)</span>
                    <span data-testid="text-subtotal">₨ {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Shipping</span>
                    <span className="text-cyan-400" data-testid="text-shipping">Free</span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-lg font-bold text-white mb-6">
                  <span>Total</span>
                  <span className="text-cyan-400" data-testid="text-total">₨ {total.toLocaleString()}</span>
                </div>

                <Link href="/checkout">
                  <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-6" data-testid="button-checkout">
                    Proceed to Checkout
                  </Button>
                </Link>

                <p className="text-xs text-gray-400 text-center mt-4">
                  You will be able to review your delivery details on the checkout page.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
