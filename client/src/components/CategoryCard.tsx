import { Card } from "@/components/ui/card";

interface CategoryCardProps {
  id: string;
  name: string;
  image: string;
  href: string;
}

export default function CategoryCard({ id, name, image, href }: CategoryCardProps) {
  return (
    <a href={href} data-testid={`link-category-${id}`}>
      <Card className="group overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer">
        <div className="aspect-square bg-muted relative overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            data-testid={`img-category-${id}`}
          />
        </div>
        <div className="p-4 text-center">
          <h3 className="font-semibold text-lg" data-testid={`text-category-${id}`}>
            {name}
          </h3>
        </div>
      </Card>
    </a>
  );
}
