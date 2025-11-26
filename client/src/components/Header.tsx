import { Search, ShoppingCart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useCart } from "@/lib/cartContext";
import logoImg from "@assets/Screenshot_20251031_205515_1764169361852.jpg";

const navItems = [
  { label: "Home", href: "/" },
  { label: "AirPods", href: "/category/airpods" },
  { label: "SmartWatches", href: "/category/smartwatches" },
  { label: "Speakers", href: "/category/speakers" },
  { label: "Phone Covers", href: "/category/phone-covers" },
  { label: "HeadPhones", href: "/category/headphones" },
  { label: "Chargers", href: "/category/chargers" },
  { label: "Cooling Fans", href: "/category/cooling-fans" },
  { label: "Power Banks", href: "/category/power-banks" }
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { items } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-[#0a1628]">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <a href="/" className="flex items-center gap-3" data-testid="link-home">
              <img src={logoImg} alt="Teqnest Logo" className="h-12 w-12 object-contain rounded" />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white leading-tight">Teqnest by Achy Miya</span>
                <span className="text-xs text-cyan-400 tracking-wider">Technology Of Next Gen</span>
              </div>
            </a>
            
            <nav className="hidden lg:flex items-center gap-6" data-testid="nav-desktop">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm text-gray-300 hover:text-cyan-400 transition-colors hover-elevate px-3 py-2 rounded-md"
                  data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center relative w-64">
              <Search className="absolute left-3 h-4 w-4 text-gray-400" />
              <Input
                type="search"
                placeholder="Search products..."
                className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search"
              />
            </div>

            <a href="/cart" className="relative" data-testid="link-cart">
              <Button variant="ghost" size="icon" className="text-white hover:text-cyan-400" data-testid="button-cart">
                <ShoppingCart className="h-5 w-5" />
              </Button>
              {items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-cyan-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center" data-testid="text-cart-count">
                  {items.length}
                </span>
              )}
            </a>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-white hover:text-cyan-400"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-white/10" data-testid="nav-mobile">
            <div className="flex flex-col gap-2">
              <div className="md:hidden mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="search"
                    placeholder="Search products..."
                    className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    data-testid="input-search-mobile"
                  />
                </div>
              </div>
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-4 py-2 text-sm text-gray-300 hover:text-cyan-400 hover-elevate rounded-md"
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
