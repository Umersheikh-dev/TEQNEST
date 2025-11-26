import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Package, MapPin, Calendar } from "lucide-react";

export default function TrackOrder() {
  const [orderNumber, setOrderNumber] = useState("");
  const [tracked, setTracked] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderNumber.trim()) {
      setTracked(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0a1628]">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12 max-w-2xl">
          <h1 className="text-4xl font-bold text-white mb-8">Track Your Order</h1>
          
          <Card className="bg-[#0d2847] border-cyan-500/20 p-8 mb-8">
            <form onSubmit={handleTrack} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Order Number
                </label>
                <Input
                  type="text"
                  placeholder="Enter your order number (e.g., ORD-12345)"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  className="bg-[#0a1628] border-cyan-500/30 text-white"
                />
              </div>
              <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-6">
                Track Order
              </Button>
            </form>
          </Card>

          {tracked && (
            <Card className="bg-[#0d2847] border-cyan-500/20 p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Order Status</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Package className="h-6 w-6 text-cyan-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-white">Order Confirmed</h3>
                    <p className="text-sm text-gray-400">Your order has been confirmed and is being prepared</p>
                  </div>
                </div>

                <div className="flex gap-4 opacity-50">
                  <MapPin className="h-6 w-6 text-cyan-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-white">Shipped</h3>
                    <p className="text-sm text-gray-400">Your order will be shipped soon</p>
                  </div>
                </div>

                <div className="flex gap-4 opacity-50">
                  <Calendar className="h-6 w-6 text-cyan-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-white">Delivered</h3>
                    <p className="text-sm text-gray-400">Estimated delivery within 5-7 days</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-cyan-500/10 border border-cyan-500/20 rounded">
                <p className="text-sm text-gray-300">
                  <strong>Estimated Delivery:</strong> {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                </p>
              </div>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
