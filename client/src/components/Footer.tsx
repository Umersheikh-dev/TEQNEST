import { Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-md bg-primary" />
              <span className="text-lg font-bold">Dynamite Accessories</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Your trusted source for premium mobile accessories in Pakistan. Quality products at unbeatable prices.
            </p>
            <div className="flex gap-2">
              <Button size="icon" variant="ghost" data-testid="button-facebook">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-instagram">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-twitter">
                <Twitter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {footerSections.map((section, idx) => (
            <div key={idx}>
              <h3 className="font-semibold mb-4" data-testid={`text-footer-section-${idx}`}>
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a
                      href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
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

        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p data-testid="text-copyright">
            © 2024 Dynamite Accessories. All rights reserved.
          </p>
          <p data-testid="text-contact">
            Contact: support@dynamiteaccessories.pk | +92 300 1234567
          </p>
        </div>
      </div>
    </footer>
  );
}
