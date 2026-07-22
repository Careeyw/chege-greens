"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

type ShopProductCardProps = {
  name: string;
  price: string;
  image: string;
  stock: number;
};

export default function ShopProductCard({
  name,
  price,
  image,
  stock,
}: ShopProductCardProps) {
  const { addToCart } = useCart();
  const router = useRouter();

  function handleBuyNow() {
    addToCart({ name, price: `KSh ${price}`, image });
    router.push("/cart");
  }

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">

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
          KSh {price}
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Stock: {stock}
        </p>

        <button
          onClick={() =>
            addToCart({
              name,
              price: `KSh ${price}`,
              image,
            })
          }
          className="w-full mt-5 bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-semibold transition"
        >
          Add to Cart
        </button>

        <button
          onClick={handleBuyNow}
          className="w-full mt-3 border border-green-700 text-green-700 hover:bg-green-50 py-3 rounded-xl font-semibold transition"
        >
          Buy Now
        </button>

      </div>

    </div>
  );
}