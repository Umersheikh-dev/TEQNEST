import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a1628]">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold text-white mb-8">About Teqnest by Achy Miya</h1>
          
          <Card className="bg-[#0d2847] border-cyan-500/20 p-8 mb-8">
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Our Mission</h2>
            <p className="text-gray-300 mb-6">
              At Teqnest by Achy Miya, we're committed to providing the best quality mobile accessories and electronics to customers across Pakistan. We believe in "Technology Of Next Gen" - bringing cutting-edge products to everyone at unbeatable prices.
            </p>

            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Why Choose Us?</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300 mb-6">
              <li>Premium quality products at competitive prices</li>
              <li>Fast and reliable delivery across Pakistan</li>
              <li>Authentic products with warranty</li>
              <li>Customer-friendly return policy</li>
              <li>Expert customer service team</li>
            </ul>

            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Our Products</h2>
            <p className="text-gray-300">
              We specialize in smart accessories including smartwatches, wireless earbuds, speakers, phone covers, headphones, chargers, cooling fans, and power banks. All our products are carefully selected to meet the highest quality standards.
            </p>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
