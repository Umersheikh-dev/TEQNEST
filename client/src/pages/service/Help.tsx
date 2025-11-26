import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { HelpCircle, MessageSquare, ShieldAlert } from "lucide-react";

export default function Help() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a1628]">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold text-white mb-12">Help Center</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-[#0d2847] border-cyan-500/20 p-6">
              <HelpCircle className="h-8 w-8 text-cyan-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">General Questions</h3>
              <ul className="text-gray-300 space-y-2 text-sm">
                <li>• How do I place an order?</li>
                <li>• What payment methods do you accept?</li>
                <li>• Do you offer international shipping?</li>
                <li>• How can I contact customer support?</li>
              </ul>
            </Card>

            <Card className="bg-[#0d2847] border-cyan-500/20 p-6">
              <MessageSquare className="h-8 w-8 text-cyan-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Order & Shipping</h3>
              <ul className="text-gray-300 space-y-2 text-sm">
                <li>• How long does delivery take?</li>
                <li>• Can I track my order?</li>
                <li>• What's your shipping policy?</li>
                <li>• Do you charge shipping fees?</li>
              </ul>
            </Card>

            <Card className="bg-[#0d2847] border-cyan-500/20 p-6">
              <ShieldAlert className="h-8 w-8 text-cyan-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Returns & Refunds</h3>
              <ul className="text-gray-300 space-y-2 text-sm">
                <li>• How do I return a product?</li>
                <li>• What's your return policy?</li>
                <li>• How long for a refund?</li>
                <li>• Are there any restocking fees?</li>
              </ul>
            </Card>

            <Card className="bg-[#0d2847] border-cyan-500/20 p-6">
              <MessageSquare className="h-8 w-8 text-cyan-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Product Issues</h3>
              <ul className="text-gray-300 space-y-2 text-sm">
                <li>• Product not working as described?</li>
                <li>• Received damaged item?</li>
                <li>• Warranty information?</li>
                <li>• Product compatibility questions?</li>
              </ul>
            </Card>
          </div>

          <Card className="bg-[#0d2847] border-cyan-500/20 p-8 mt-8">
            <h2 className="text-2xl font-bold text-white mb-4">Didn't find what you're looking for?</h2>
            <p className="text-gray-300 mb-4">
              Contact our support team directly via WhatsApp at <strong>+92314 2254046</strong> or email us at <strong>teqnestbyachymia@gmail.com</strong>
            </p>
            <p className="text-gray-400 text-sm">
              We're available Monday to Sunday from 10 AM to 8 PM (PKT)
            </p>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
