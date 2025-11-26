import CategoryCard from '../CategoryCard';
import airpodsIcon from "@assets/generated_images/airpods_category_icon.png";

export default function CategoryCardExample() {
  return (
    <div className="p-8 max-w-xs">
      <CategoryCard
        id="airpods"
        name="AirPods"
        image={airpodsIcon}
        href="#airpods"
      />
    </div>
  );
}
