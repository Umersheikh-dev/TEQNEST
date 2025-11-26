import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";
import WhyShopSection from "@/components/WhyShopSection";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

import smartwatchImg from "@assets/generated_images/premium_smartwatch_product_photo.png";
import airpodsImg from "@assets/generated_images/wireless_earbuds_product.png";
import phoneCaseImg from "@assets/generated_images/premium_phone_case.png";
import speakerImg from "@assets/generated_images/bluetooth_speaker_product.png";
import headphonesImg from "@assets/generated_images/wireless_headphones_product.png";

import airpodsIcon from "@assets/generated_images/airpods_category_icon.png";
import smartwatchIcon from "@assets/generated_images/smartwatch_category_icon.png";
import speakerIcon from "@assets/generated_images/speaker_category_icon.png";
import phoneCaseIcon from "@assets/generated_images/phone_case_category_icon.png";

//todo: remove mock functionality - featured products data
const featuredProducts = [
  {
    id: "1",
    image: smartwatchImg,
    title: "HK10 Pro Max Series 10 Smart Watch – Super AMOLED, 90Hz Refresh, Always On Display, ChatGPT Integrated",
    rating: 5,
    ratingCount: 25,
    originalPrice: 12299,
    currentPrice: 6449,
    discount: 50,
    categories: ["SmartWatches", "Featured"]
  },
  {
    id: "2",
    image: airpodsImg,
    title: "Premium Wireless Earbuds – Active Noise Cancellation, 24Hr Battery, Premium Sound Quality",
    rating: 5,
    ratingCount: 18,
    originalPrice: 8999,
    currentPrice: 4499,
    discount: 50,
    categories: ["AirPods"]
  },
  {
    id: "3",
    image: phoneCaseImg,
    title: "Premium Gradient iPhone Case – Shockproof, Wireless Charging Compatible, Slim Design",
    rating: 4.5,
    ratingCount: 42,
    originalPrice: 2999,
    currentPrice: 1499,
    discount: 50,
    categories: ["Phone Covers"]
  },
  {
    id: "4",
    image: speakerImg,
    title: "Portable Bluetooth Speaker – 360° Sound, IPX7 Waterproof, 20Hr Battery Life",
    rating: 5,
    ratingCount: 31,
    originalPrice: 7999,
    currentPrice: 3999,
    discount: 50,
    categories: ["Speakers"]
  }
];

//todo: remove mock functionality - trending products data
const trendingProducts = [
  {
    id: "5",
    image: headphonesImg,
    title: "Premium Over-Ear Wireless Headphones – Active Noise Cancellation, 40Hr Battery",
    rating: 5,
    ratingCount: 67,
    originalPrice: 15999,
    currentPrice: 7999,
    discount: 50,
    categories: ["Headphones"]
  },
  {
    id: "6",
    image: smartwatchImg,
    title: "JS Watch 7 Ultra 47mm Samsung Smart Watch – Full Connectivity, Health Tracking",
    rating: 5,
    ratingCount: 4,
    originalPrice: 9399,
    currentPrice: 4699,
    discount: 50,
    categories: ["SmartWatches"]
  },
  {
    id: "7",
    image: phoneCaseImg,
    title: "Premium Metal Protective iPhone Kit – Ultra-Slim Metal Frame & Full Body Safety",
    rating: 4.5,
    ratingCount: 28,
    originalPrice: 6299,
    currentPrice: 3149,
    discount: 50,
    categories: ["Phone Covers", "Metal Cases"]
  },
  {
    id: "8",
    image: airpodsImg,
    title: "Pro Max Wireless Earbuds – Spatial Audio, Transparency Mode, Premium Build",
    rating: 5,
    ratingCount: 53,
    originalPrice: 11999,
    currentPrice: 5999,
    discount: 50,
    categories: ["AirPods"]
  }
];

//todo: remove mock functionality - categories data
const categories = [
  { id: "airpods", name: "AirPods", image: airpodsIcon, href: "#airpods" },
  { id: "smartwatches", name: "SmartWatches", image: smartwatchIcon, href: "#smartwatches" },
  { id: "speakers", name: "Speakers", image: speakerIcon, href: "#speakers" },
  { id: "phone-covers", name: "Phone Covers", image: phoneCaseIcon, href: "#phone-covers" },
  { id: "headphones", name: "HeadPhones", image: headphonesImg, href: "#headphones" },
  { id: "chargers", name: "Chargers", image: speakerIcon, href: "#chargers" },
  { id: "cooling-fans", name: "Cooling Fans", image: phoneCaseIcon, href: "#cooling-fans" },
  { id: "power-banks", name: "Power Banks", image: smartwatchIcon, href: "#power-banks" }
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <HeroBanner />

        <section className="py-12 container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>

        <section className="py-16 bg-[#0d2847]/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" data-testid="text-categories-title">
              Shop by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
              {categories.map((category) => (
                <CategoryCard key={category.id} {...category} />
              ))}
            </div>
          </div>
        </section>

        <WhyShopSection />

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl md:text-4xl font-bold" data-testid="text-trending-title">
                Trending Items
              </h2>
              <Button variant="outline" data-testid="button-view-all">
                View All
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {trendingProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-[#0d2847]/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[smartwatchImg, airpodsImg, phoneCaseImg, speakerImg].map((img, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="group relative overflow-hidden rounded-md aspect-[3/4] hover-elevate active-elevate-2 transition-all border border-cyan-500/20"
                  data-testid={`link-promo-${idx}`}
                >
                  <img
                    src={img}
                    alt={`Promotional banner ${idx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
