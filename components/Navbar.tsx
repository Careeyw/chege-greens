"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { cart } = useCart();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Chege Greens Logo"
            width={60}
            height={60}
          />

          <h1 className="hidden sm:block text-2xl font-bold text-green-700">
            Chege Greens
          </h1>
        </Link>

        {/* Navigation */}
       <ul className="hidden md:flex gap-8 text-gray-700 font-medium">

          <li>
            <Link
              href="/#home"
              className="hover:text-green-600 transition-colors duration-300"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              href="/#shop"
              className="hover:text-green-600 transition-colors duration-300"
            >
              Shop
            </Link>
          </li>

          <li>
            <Link
              href="/#about"
              className="hover:text-green-600 transition-colors duration-300"
            >
              About Us
            </Link>
          </li>

          <li>
            <Link
              href="/#contact"
              className="hover:text-green-600 transition-colors duration-300"
            >
              Contacts
            </Link>
          </li>

        </ul>

        {/* Cart */}
        <Link
          href="/cart"
         className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-3 sm:px-5 py-3 rounded-xl transition duration-300 whitespace-nowrap"
        >
          <ShoppingCart size={20} />
          Cart ({mounted ? totalItems : 0})
        </Link>

      </div>
    </nav>
  );
}