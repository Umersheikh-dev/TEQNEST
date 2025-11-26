import { Facebook, Instagram, MessageCircle, Smartphone } from "lucide-react";
import { SiTiktok } from "react-icons/si";
import { Button } from "@/components/ui/button";
import logoImg from "@assets/Screenshot_20251031_205515_1764169361852.jpg";

const footerSections = [
  {
    title: "Shop",
    links: [
      { label: "AirPods", href: "/category/airpods" },
      { label: "SmartWatches", href: "/category/smartwatches" },
      { label: "Speakers", href: "/category/speakers" },
      { label: "Phone Covers", href: "/category/phone-covers" },
      { label: "Headphones", href: "/category/headphones" }
    ]
  },
  {
    title: "Information",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Shipping Policy", href: "/shipping-policy" },
      { label: "Return Policy", href: "/return-policy" },
      { label: "Privacy Policy", href: "/privacy-policy" }
    ]
  },
  {
    title: "Customer Service",
    links: [
      { label: "Track Order", href: "/track-order" },
      { label: "Help Center", href: "/help" },
      { label: "FAQs", href: "/faqs" },
      { label: "Terms & Conditions", href: "/terms-conditions" }
    ]
  }
];

const socialLinks = [
  {
    icon: Facebook,
    href: "https://www.facebook.com/share/1KeNHZc28N/",
    testid: "button-facebook",
    label: "Facebook"
  },
  {
    icon: Instagram,
    href: "https://www.instagram.com/teqnestbyachymiya?igsh=Y3p0Z3JoeWpkeDdm",
    testid: "button-instagram",
    label: "Instagram"
  },
  {
    icon: SiTiktok,
    href: "https://www.tiktok.com/@teqnestbyachymiya?_r=1&_t=ZS-91j1ROHMGDB",
    testid: "button-tiktok",
    label: "TikTok"
  }
];

export default function Footer() {
  return (
    <footer className="border-t bg-[#0a1628] text-white relative">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logoImg} alt="Teqnest Logo" className="h-12 w-12 object-contain rounded" />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white leading-tight">Teqnest by Achy Miya</span>
                <span className="text-xs text-cyan-400 tracking-wider">Technology Of Next Gen</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Your trusted source for premium mobile accessories in Pakistan. Quality products at unbeatable prices.
            </p>
            <div className="flex gap-2 mb-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.testid}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.label}
                    data-testid={social.testid}
                    className="inline-flex items-center justify-center h-9 w-9 rounded hover-elevate active-elevate-2 text-gray-400 hover:text-cyan-400 transition-all duration-200"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-cyan-400" />
                <span>Call: 0314 2254046</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-cyan-400" />
                <span>WhatsApp: +92314 2254046</span>
              </div>
              <div className="text-xs mt-2">
                <span>Email: teqnestbyachymia@gmail.com</span>
              </div>
            </div>
          </div>

          {footerSections.map((section, idx) => (
            <div key={idx}>
              <h3 className="font-semibold text-white mb-4" data-testid={`text-footer-section-${idx}`}>
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="rounded-lg overflow-hidden border border-cyan-500/20">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.0486969268823!2d67.07418!3d24.9759!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e9b9c9c9c9b%3A0x9c9c9c9c9c9c9c9c!2sNazimabad%205E%2C%20Karachi!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              data-testid="map-location"
              className="w-full h-full"
            ></iframe>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p data-testid="text-copyright">
            © 2024 Teqnest by Achy Miya. All rights reserved.
          </p>
          <a 
            href="https://wa.me/923142254046" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors hover:scale-105 transform"
            data-testid="button-whatsapp"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <a 
        href="https://wa.me/923142254046"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 md:hidden"
        data-testid="button-whatsapp-floating"
        title="Chat with us on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </footer>
  );
}
