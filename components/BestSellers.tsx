"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export default function BestSellers() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("/api/products");

        const data = await response.json();

        // Only keep these four products
        const bestSellers = data.filter((product: Product) =>
          ["Broccoli", "Spinach", "Tomatoes", "Lettuce"].includes(product.name)
        );

        setProducts(bestSellers);
      } catch (error) {
        console.error("Failed to load products:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-900">
          Best Sellers
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Our customers' favorite fresh picks.
        </p>

        {loading ? (
          <p className="text-center mt-12 text-gray-600">
            Loading products...
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                price={`KSh ${product.price}`}
                image={product.image}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}