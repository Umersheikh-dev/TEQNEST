import ProductCard from '../ProductCard';
import smartwatchImg from "@assets/generated_images/premium_smartwatch_product_photo.png";

export default function ProductCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ProductCard
        id="1"
        image={smartwatchImg}
        title="HK10 Pro Max Series 10 Smart Watch – Super AMOLED, 90Hz Refresh, Always On Display"
        rating={5}
        ratingCount={25}
        originalPrice={12299}
        currentPrice={6449}
        discount={50}
        categories={["SmartWatches", "Featured"]}
      />
    </div>
  );
}
