import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { MessageCircle, Smartphone, Mail } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a1628]">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold text-white mb-12">Contact Us</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-[#0d2847] border-cyan-500/20 p-6 flex flex-col items-center text-center">
              <Smartphone className="h-12 w-12 text-cyan-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Call Us</h3>
              <p className="text-gray-300">0314 2254046</p>
            </Card>

            <Card className="bg-[#0d2847] border-cyan-500/20 p-6 flex flex-col items-center text-center">
              <MessageCircle className="h-12 w-12 text-cyan-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">WhatsApp</h3>
              <p className="text-gray-300">+92314 2254046</p>
            </Card>

            <Card className="bg-[#0d2847] border-cyan-500/20 p-6 flex flex-col items-center text-center">
              <Mail className="h-12 w-12 text-cyan-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-gray-300">teqnestbyachymia@gmail.com</p>
            </Card>
          </div>

          <Card className="bg-[#0d2847] border-cyan-500/20 p-8 mt-8">
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Business Hours</h2>
            <p className="text-gray-300 mb-2">Monday - Friday: 10:00 AM - 8:00 PM</p>
            <p className="text-gray-300 mb-4">Saturday - Sunday: 11:00 AM - 7:00 PM</p>
            
            <h2 className="text-2xl font-bold text-cyan-400 mb-4 mt-6">Location</h2>
            <p className="text-gray-300">Nazimabad 5E, Karachi, Pakistan</p>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
