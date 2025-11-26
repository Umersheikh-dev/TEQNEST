import { useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Card } from "@/components/ui/card";

export default function CategoryProducts() {
  const [location] = useLocation();
  const categorySlug = location.split("/").pop();

  // Mock products by category
  const productsByCategory: Record<string, any[]> = {
    "smartwatches": [
      { id: "1", title: "HK10 Pro Max Smart Watch", price: 6449, originalPrice: 12299, rating: 5, ratingCount: 25 },
      { id: "2", title: "JS Watch 7 Ultra 47mm", price: 4699, originalPrice: 9399, rating: 5, ratingCount: 4 },
    ],
    "airpods": [
      { id: "3", title: "Premium Wireless Earbuds Pro", price: 4499, originalPrice: 8999, rating: 5, ratingCount: 18 },
      { id: "4", title: "Pro Max Wireless Earbuds", price: 5999, originalPrice: 11999, rating: 5, ratingCount: 53 },
    ],
    "speakers": [
      { id: "5", title: "Portable Bluetooth Speaker 360°", price: 3999, originalPrice: 7999, rating: 5, ratingCount: 31 },
    ],
    "phone-covers": [
      { id: "6", title: "Premium iPhone Case Gradient", price: 1499, originalPrice: 2999, rating: 4.5, ratingCount: 42 },
      { id: "7", title: "Metal Protective iPhone Kit", price: 3149, originalPrice: 6299, rating: 4.5, ratingCount: 28 },
    ],
    "headphones": [
      { id: "8", title: "Premium Over-Ear Headphones", price: 7999, originalPrice: 15999, rating: 5, ratingCount: 67 },
    ],
  };

  const products = productsByCategory[categorySlug as string] || [];
  const categoryName = categorySlug?.replace(/-/g, " ").toUpperCase() || "Products";

  return (
    <div className="min-h-screen flex flex-col bg-[#0a1628]">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold text-white mb-12">{categoryName}</h1>
          
          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard 
                  key={product.id}
                  id={product.id}
                  title={product.title}
                  image=""
                  rating={product.rating}
                  ratingCount={product.ratingCount}
                  originalPrice={product.originalPrice}
                  currentPrice={product.price}
                  discount={Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}
                  categories={[categoryName]}
                />
              ))}
            </div>
          ) : (
            <Card className="bg-[#0d2847] border-cyan-500/20 p-8 text-center">
              <p className="text-gray-300 text-lg">No products found in this category.</p>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
