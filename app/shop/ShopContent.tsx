"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ShopProductCard from "@/components/ShopProductCard";

type Product = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  stock: number;
};

export default function ShopContent() {
  const searchParams = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "Leafy Greens"
  );

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const categories = [
    "Leafy Greens",
    "Fruits",
    "Vegetables",
    "Herbs",
  ];

  useEffect(() => {
    const category = searchParams.get("category");

    if (category) {
      setSelectedCategory(category);
    }
  }, [searchParams]);

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);

      try {
        const response = await fetch(
          `/api/products?category=${encodeURIComponent(selectedCategory)}`
        );

        const data = await response.json();

        setProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [selectedCategory]);

  return (
    <>
      <Navbar />

      <main className="bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-16">

          <h1 className="text-5xl font-bold text-[#1B4D3E]">
            Shop
          </h1>

          <p className="mt-4 text-gray-600">
            Browse our fresh farm products.
          </p>


          <div className="flex flex-wrap gap-4 mt-10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition ${
                  selectedCategory === category
                    ? "bg-green-700 text-white"
                    : "bg-white text-gray-700 border border-gray-300 hover:bg-green-50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>


          <div className="mt-12">

            <h2 className="text-3xl font-bold text-[#1B4D3E]">
              {selectedCategory}
            </h2>


            {loading ? (
              <p className="mt-6 text-gray-600">
                Loading products...
              </p>
            ) : products.length === 0 ? (
              <div className="mt-8 bg-white rounded-2xl shadow-md p-10 text-center">

                <h3 className="text-2xl font-semibold text-gray-700">
                  No products found
                </h3>

                <p className="mt-3 text-gray-500">
                  Products for this category will appear here soon.
                </p>

              </div>
            ) : (

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">

                {products.map((product) => (

                  <ShopProductCard
                    key={product.id}
                    name={product.name}
                    price={product.price}
                    image={product.image}
                    stock={product.stock}
                  />

                ))}

              </div>

            )}

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}