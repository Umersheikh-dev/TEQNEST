import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const [expanded, setExpanded] = useState<number | null>(0);

  const faqs = [
    {
      q: "What payment methods do you accept?",
      a: "We accept Cash on Delivery (COD), Easypaisa, and Bank Transfers. Choose your preferred method at checkout."
    },
    {
      q: "How long does shipping take?",
      a: "Standard shipping takes 3-7 business days depending on your location in Pakistan. Orders are processed within 24-48 hours."
    },
    {
      q: "Can I return products?",
      a: "Yes! We have a 7-day return policy for unopened products. Opened items can be returned within 3 days with a 20% restocking fee."
    },
    {
      q: "Are your products authentic?",
      a: "Absolutely! All our products are 100% authentic and come with warranty from the manufacturer."
    },
    {
      q: "Do you offer free shipping?",
      a: "Free shipping is available on orders above PKR 5,000. Regular orders have minimal shipping charges."
    },
    {
      q: "How do I track my order?",
      a: "You can track your order using the order number provided in your confirmation email. Visit our 'Track Order' page."
    },
    {
      q: "What if I receive a damaged product?",
      a: "Contact us immediately via WhatsApp or email with photos. We'll replace or refund the product immediately."
    },
    {
      q: "Do you deliver outside Karachi?",
      a: "Yes! We deliver across all major cities in Pakistan. Shipping charges vary based on location."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#0a1628]">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12 max-w-2xl">
          <h1 className="text-4xl font-bold text-white mb-12">Frequently Asked Questions</h1>
          
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <Card 
                key={idx}
                className="bg-[#0d2847] border-cyan-500/20 overflow-hidden cursor-pointer transition-all"
                onClick={() => setExpanded(expanded === idx ? null : idx)}
              >
                <div className="p-6 flex items-center justify-between hover:bg-cyan-500/5">
                  <h3 className="font-semibold text-white">{faq.q}</h3>
                  <ChevronDown 
                    className={`h-5 w-5 text-cyan-400 transition-transform ${expanded === idx ? "rotate-180" : ""}`}
                  />
                </div>
                
                {expanded === idx && (
                  <div className="px-6 pb-6 pt-0 border-t border-cyan-500/20">
                    <p className="text-gray-300">{faq.a}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
