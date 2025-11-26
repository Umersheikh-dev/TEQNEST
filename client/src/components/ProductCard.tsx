import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Eye, Heart } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  id: string;
  image: string;
  title: string;
  rating: number;
  ratingCount: number;
  originalPrice: number;
  currentPrice: number;
  discount?: number;
  categories?: string[];
  onAddToCart?: () => void;
}

export default function ProductCard({
  id,
  image,
  title,
  rating,
  ratingCount,
  originalPrice,
  currentPrice,
  discount,
  categories = [],
  onAddToCart
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      className="group relative overflow-visible border hover-elevate transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`card-product-${id}`}
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        {discount && (
          <Badge className="absolute top-2 left-2 z-10 bg-destructive text-destructive-foreground" data-testid={`badge-discount-${id}`}>
            -{discount}%
          </Badge>
        )}
        
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          data-testid={`img-product-${id}`}
        />

        {isHovered && (
          <div className="absolute top-2 right-2 flex flex-col gap-2 z-10">
            <Button
              size="icon"
              variant="secondary"
              className="h-9 w-9 bg-background/90 backdrop-blur-sm"
              onClick={() => console.log('Quick view:', id)}
              data-testid={`button-quickview-${id}`}
            >
              <Eye className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-9 w-9 bg-background/90 backdrop-blur-sm"
              onClick={() => console.log('Add to wishlist:', id)}
              data-testid={`button-wishlist-${id}`}
            >
              <Heart className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      <div className="p-4 space-y-3">
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {categories.slice(0, 2).map((cat, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs" data-testid={`badge-category-${id}-${idx}`}>
                {cat}
              </Badge>
            ))}
          </div>
        )}

        <h3 className="font-semibold text-sm line-clamp-2 min-h-[2.5rem]" data-testid={`text-title-${id}`}>
          {title}
        </h3>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${i < Math.floor(rating) ? 'fill-primary text-primary' : 'fill-muted text-muted'}`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground" data-testid={`text-rating-${id}`}>
            ({ratingCount})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground line-through" data-testid={`text-original-price-${id}`}>
            ₨ {originalPrice.toLocaleString()}
          </span>
          <span className="text-lg font-bold text-primary" data-testid={`text-current-price-${id}`}>
            ₨ {currentPrice.toLocaleString()}
          </span>
        </div>

        <Button
          className="w-full"
          onClick={onAddToCart || (() => console.log('Select options for:', id))}
          data-testid={`button-add-cart-${id}`}
        >
          Add to Cart
        </Button>
      </div>
    </Card>
  );
}
