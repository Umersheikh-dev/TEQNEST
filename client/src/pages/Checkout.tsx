import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { CreditCard, Truck, DollarSign } from "lucide-react";

export default function Checkout() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    customerName: "",
    customerNumber: "",
    city: "",
    fullAddress: "",
  });
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "easypaisa" | "bank-transfer">("cod");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.customerName.trim()) {
      toast({ title: "Error", description: "Please enter your name", variant: "destructive" });
      return false;
    }
    if (!formData.customerNumber.trim() || formData.customerNumber.length < 10) {
      toast({ title: "Error", description: "Please enter a valid phone number", variant: "destructive" });
      return false;
    }
    if (!formData.city.trim()) {
      toast({ title: "Error", description: "Please select a city", variant: "destructive" });
      return false;
    }
    if (!formData.fullAddress.trim()) {
      toast({ title: "Error", description: "Please enter your full address", variant: "destructive" });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      toast({
        title: "Order Placed!",
        description: `Your order has been placed successfully. Payment method: ${paymentMethod.toUpperCase()}`,
      });
      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to place order. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0a1628]">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold text-white mb-12" data-testid="heading-checkout">
            Checkout
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Delivery Form */}
            <div className="lg:col-span-2">
              <Card className="bg-[#0d2847] border-cyan-500/20 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Truck className="h-6 w-6 text-cyan-400" />
                  <h2 className="text-2xl font-bold text-white">Delivery Information</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Customer Name *
                    </label>
                    <Input
                      type="text"
                      name="customerName"
                      placeholder="Enter your full name"
                      value={formData.customerName}
                      onChange={handleInputChange}
                      className="bg-[#0a1628] border-cyan-500/30 text-white"
                      data-testid="input-customer-name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Customer Number *
                    </label>
                    <Input
                      type="tel"
                      name="customerNumber"
                      placeholder="Enter your phone number"
                      value={formData.customerNumber}
                      onChange={handleInputChange}
                      className="bg-[#0a1628] border-cyan-500/30 text-white"
                      data-testid="input-customer-number"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      City *
                    </label>
                    <Input
                      type="text"
                      name="city"
                      placeholder="Enter your city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="bg-[#0a1628] border-cyan-500/30 text-white"
                      data-testid="input-city"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Full Address *
                    </label>
                    <Textarea
                      name="fullAddress"
                      placeholder="Enter your complete shipping address"
                      value={formData.fullAddress}
                      onChange={handleInputChange}
                      className="bg-[#0a1628] border-cyan-500/30 text-white min-h-24"
                      data-testid="input-address"
                    />
                  </div>

                  {/* Payment Methods */}
                  <div className="border-t border-cyan-500/20 pt-6 mt-6">
                    <div className="flex items-center gap-3 mb-6">
                      <CreditCard className="h-6 w-6 text-cyan-400" />
                      <h3 className="text-xl font-bold text-white">Payment Method</h3>
                    </div>

                    {/* Cash on Delivery */}
                    <div className="mb-4 p-4 border border-cyan-500/20 rounded-lg hover:border-cyan-400/50 cursor-pointer transition-colors"
                      onClick={() => setPaymentMethod("cod")}
                      data-testid="option-cod"
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === "cod"}
                          onChange={() => setPaymentMethod("cod")}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-white">Cash on Delivery (COD)</h4>
                          <p className="text-sm text-gray-400">Pay when you receive your order</p>
                        </div>
                      </div>
                    </div>

                    {/* Easypaisa */}
                    <div className="mb-4 p-4 border border-cyan-500/20 rounded-lg hover:border-cyan-400/50 cursor-pointer transition-colors"
                      onClick={() => setPaymentMethod("easypaisa")}
                      data-testid="option-easypaisa"
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === "easypaisa"}
                          onChange={() => setPaymentMethod("easypaisa")}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-white">Easypaisa</h4>
                          <p className="text-sm text-gray-400 mt-2">
                            <strong>Account Title:</strong> Muhammad Nadeem<br/>
                            <strong>Mobile Number:</strong> 03456111850<br/>
                            <strong>Note:</strong> Transfer fund and share receipt via WhatsApp
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Bank Transfer */}
                    <div className="mb-6 p-4 border border-cyan-500/20 rounded-lg hover:border-cyan-400/50 cursor-pointer transition-colors"
                      onClick={() => setPaymentMethod("bank-transfer")}
                      data-testid="option-bank-transfer"
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === "bank-transfer"}
                          onChange={() => setPaymentMethod("bank-transfer")}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-white">Bank Transfer</h4>
                          <p className="text-sm text-gray-400 mt-2">
                            <strong>Account Title:</strong> Muhammed Nadeem<br/>
                            <strong>Account Number:</strong> 99180113096978<br/>
                            <strong>Note:</strong> Transfer funds and share receipt via WhatsApp
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-6"
                    disabled={isSubmitting}
                    data-testid="button-place-order"
                  >
                    {isSubmitting ? "Processing..." : "Place Order"}
                  </Button>
                </form>
              </Card>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="bg-[#0d2847] border-cyan-500/20 p-6 sticky top-4">
                <div className="flex items-center gap-3 mb-4">
                  <DollarSign className="h-6 w-6 text-cyan-400" />
                  <h3 className="text-xl font-bold text-white">Order Summary</h3>
                </div>

                <div className="space-y-3 border-b border-cyan-500/20 pb-4 mb-4">
                  <div className="flex justify-between text-gray-300">
                    <span>Subtotal</span>
                    <span>PKR 5,999</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Shipping</span>
                    <span className="text-cyan-400">Free</span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-lg font-bold text-white mb-6">
                  <span>Total</span>
                  <span className="text-cyan-400">PKR 5,999</span>
                </div>

                <div className="bg-cyan-500/10 border border-cyan-500/20 p-4 rounded-lg">
                  <p className="text-sm text-gray-300">
                    Your order will be processed after delivery confirmation. Thank you for shopping with Teqnest!
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
