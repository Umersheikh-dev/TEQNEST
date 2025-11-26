import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";

export default function Policies() {
  const [location] = useLocation();
  const policyType = location.split("/").pop();

  const policies: Record<string, { title: string; content: string[] }> = {
    "shipping-policy": {
      title: "Shipping Policy",
      content: [
        "We offer fast and reliable shipping across all major cities in Pakistan.",
        "Orders are processed within 24-48 hours of payment confirmation.",
        "Standard shipping takes 3-7 business days depending on location.",
        "We partner with trusted courier services to ensure safe delivery.",
        "Shipping charges are calculated based on order weight and destination.",
        "Free shipping is available on orders above PKR 5,000.",
      ]
    },
    "return-policy": {
      title: "Return Policy",
      content: [
        "We accept returns within 7 days of delivery for most items.",
        "Products must be unopened and in original packaging for full refund.",
        "Opened products can be returned within 3 days with 20% restocking fee.",
        "Defective or damaged items will be replaced or refunded immediately.",
        "Refunds are processed within 5-7 business days.",
        "Shipping costs for returns are borne by the customer unless the product is defective.",
      ]
    },
    "privacy-policy": {
      title: "Privacy Policy",
      content: [
        "We respect your privacy and protect your personal information.",
        "Personal data collected is used only for order processing and communication.",
        "We do not share your information with third parties without consent.",
        "Your payment information is encrypted and stored securely.",
        "You can request to view, modify, or delete your personal data anytime.",
        "Cookies are used to improve your browsing experience on our website.",
      ]
    },
    "terms-conditions": {
      title: "Terms & Conditions",
      content: [
        "By using our website, you agree to these terms and conditions.",
        "All products are sold 'as is' unless otherwise specified.",
        "Prices and availability are subject to change without notice.",
        "We reserve the right to refuse or cancel any order.",
        "Users are responsible for maintaining confidentiality of account information.",
        "We are not liable for indirect or consequential damages.",
      ]
    }
  };

  const policy = policies[policyType as keyof typeof policies] || policies["shipping-policy"];

  return (
    <div className="min-h-screen flex flex-col bg-[#0a1628]">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12 max-w-3xl">
          <h1 className="text-4xl font-bold text-white mb-8">{policy.title}</h1>
          
          <Card className="bg-[#0d2847] border-cyan-500/20 p-8">
            <ul className="space-y-4">
              {policy.content.map((item, idx) => (
                <li key={idx} className="flex gap-4">
                  <span className="text-cyan-400 font-bold flex-shrink-0">{idx + 1}.</span>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
