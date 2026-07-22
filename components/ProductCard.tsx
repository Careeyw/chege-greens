"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";

type ProductCardProps = {
  name: string;
  price: string;
  image: string;
};

export default function ProductCard({
  name,
  price,
  image,
}: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      <Image
        src={image}
        alt={name}
        width={400}
        height={300}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900">
          {name}
        </h3>

        <p className="mt-2 text-lg font-semibold text-green-700">
          {price}
        </p>

        <button
          onClick={() => addToCart({ name, price, image })}
          className="w-full mt-5 bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-semibold transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}