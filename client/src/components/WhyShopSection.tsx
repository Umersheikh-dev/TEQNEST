import { Award, DollarSign, Headphones } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Award,
    title: "High Quality, Always",
    description: "With top brands like Sony, Xiaomi, and Joyroom, quality is a given."
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    description: "We believe quality tech shouldn't break the bank, so our prices are designed to be competitive."
  },
  {
    icon: Headphones,
    title: "Exceptional Customer Support",
    description: "With over 2,000 happy customers, we ensure every step of your shopping journey is smooth."
  }
];

export default function WhyShopSection() {
  return (
    <section className="py-16 bg-[#0a1628]">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white" data-testid="text-why-shop-title">
          Why Shop at Teqnest?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Card key={idx} className="p-6 text-center hover-elevate transition-all bg-[#0d2847] border-cyan-500/20" data-testid={`card-feature-${idx}`}>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-500/10 mb-4">
                  <Icon className="h-8 w-8 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white" data-testid={`text-feature-title-${idx}`}>
                  {feature.title}
                </h3>
                <p className="text-gray-400" data-testid={`text-feature-desc-${idx}`}>
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
