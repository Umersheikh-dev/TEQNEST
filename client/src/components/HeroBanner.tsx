import { Button } from "@/components/ui/button";
import heroBannerImg from "@assets/generated_images/hero_banner_tech_accessories.png";

export default function HeroBanner() {
  return (
    <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden bg-gradient-to-r from-primary/10 to-primary/5">
      <div className="absolute inset-0">
        <img
          src={heroBannerImg}
          alt="Premium Tech Accessories"
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />
      </div>

      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" data-testid="text-hero-title">
            Premium Tech Accessories
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90" data-testid="text-hero-subtitle">
            Discover our exclusive collection of smartwatches, AirPods, phone cases, and more at unbeatable prices
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" data-testid="button-shop-now">
              Shop Now
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20" data-testid="button-explore">
              Explore Categories
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
