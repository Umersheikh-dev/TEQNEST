import { Button } from "@/components/ui/button";
import heroBannerImg from "@assets/generated_images/hero_banner_tech_accessories.png";

export default function HeroBanner() {
  return (
    <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden bg-gradient-to-r from-[#0a1628] to-[#0d2847]">
      <div className="absolute inset-0">
        <img
          src={heroBannerImg}
          alt="Premium Tech Accessories"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/90 to-[#0a1628]/60" />
      </div>

      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white">
          <p className="text-cyan-400 text-sm font-semibold tracking-wider mb-2" data-testid="text-hero-tagline">
            TECHNOLOGY OF NEXT GEN
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" data-testid="text-hero-title">
            Premium Tech Accessories
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-300" data-testid="text-hero-subtitle">
            Discover our exclusive collection of smartwatches, AirPods, phone cases, and more at unbeatable prices
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-white" data-testid="button-shop-now">
              Shop Now
            </Button>
            <Button size="lg" variant="outline" className="border-cyan-500/50 bg-cyan-500/10 backdrop-blur-sm text-cyan-400 hover:bg-cyan-500/20 hover:text-white" data-testid="button-explore">
              Explore Categories
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
