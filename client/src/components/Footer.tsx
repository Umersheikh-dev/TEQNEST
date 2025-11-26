import { Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImg from "@assets/Screenshot_20251031_205515_1764169361852.jpg";

const footerSections = [
  {
    title: "Shop",
    links: ["AirPods", "SmartWatches", "Speakers", "Phone Covers", "Headphones"]
  },
  {
    title: "Information",
    links: ["About Us", "Contact", "Shipping Policy", "Return Policy", "Privacy Policy"]
  },
  {
    title: "Customer Service",
    links: ["Track Order", "Help Center", "FAQs", "Terms & Conditions"]
  }
];

export default function Footer() {
  return (
    <footer className="border-t bg-[#0a1628] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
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
            <div className="flex gap-2">
              <Button size="icon" variant="ghost" className="text-gray-400 hover:text-cyan-400" data-testid="button-facebook">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" className="text-gray-400 hover:text-cyan-400" data-testid="button-instagram">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" className="text-gray-400 hover:text-cyan-400" data-testid="button-twitter">
                <Twitter className="h-4 w-4" />
              </Button>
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
                      href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                      data-testid={`link-footer-${link.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p data-testid="text-copyright">
            © 2024 Teqnest by Achy Miya. All rights reserved.
          </p>
          <p data-testid="text-contact">
            Contact: support@teqnest.pk | +92 300 1234567
          </p>
        </div>
      </div>
    </footer>
  );
}
