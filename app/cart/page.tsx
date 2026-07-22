"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

export default function CartPage() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const subtotal = cart.reduce((total, item) => {
    const price = Number(item.price.replace("KSh ", ""));
    return total + price * item.quantity;
  }, 0);

  const delivery = cart.length > 0 ? 150 : 0;
  const total = subtotal + delivery;

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [firstName, setFirstName] = useState("");
const [lastName, setLastName] = useState("");
const [phone, setPhone] = useState("");
const [email, setEmail] = useState("");
const [county, setCounty] = useState("");
const [town, setTown] = useState("");
const [address, setAddress] = useState("");
const [notes, setNotes] = useState("");

const [loading, setLoading] = useState(false);
const [message, setMessage] = useState("");
function formatPhoneNumber(phone: string) {
  const cleaned = phone.replace(/\s+/g, "");

  if (cleaned.startsWith("07")) {
    return "254" + cleaned.substring(1);
  }

  if (cleaned.startsWith("01")) {
    return "254" + cleaned.substring(1);
  }

  if (cleaned.startsWith("254")) {
    return cleaned;
  }

  return cleaned;
}

async function handlePayment() {
  if (!firstName || !lastName || !phone || !county || !town || !address) {
    setMessage("Please fill in all required fields.");
    return;
  }

  setLoading(true);
  setMessage("");

  try {
    const response = await fetch("/api/mpesa/stkpush", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        phone: formatPhoneNumber(phone),
        amount: total,
        accountReference: "Chege Greens",
        transactionDesc: "Fresh Produce Order",
      }),
    });

    const result = await response.json();

    if (
      result.ResponseCode === "0" ||
      result.responseCode === "0"
    ) {
      setMessage(
        "STK Push sent successfully. Please check your phone and enter your M-Pesa PIN."
      );
    } else {
      setMessage(
        result.errorMessage ||
          result.ResponseDescription ||
          "Failed to send STK Push."
      );
    }
  } catch (error) {
    console.error(error);
    setMessage("Something went wrong while contacting Safaricom.");
  }

  setLoading(false);
}

  return (
    <>
      <Navbar />

      <main className="bg-gray-50 min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-4xl font-bold text-[#1B4D3E] mb-10">
            {isCheckingOut ? "Checkout" : "Shopping Cart"}
          </h1>

          <div className="grid lg:grid-cols-3 gap-8">

            {/* Left Side */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-md p-8">

              {!isCheckingOut ? (

                cart.length === 0 ? (

                  <div className="text-center py-20">

                    <h2 className="text-2xl font-semibold text-gray-700">
                      Your cart is empty
                    </h2>

                    <p className="mt-3 text-gray-500">
                      Looks like you haven't added any fresh products yet.
                    </p>

                    <a
                      href="/"
                      className="inline-block mt-8 bg-green-700 text-white px-8 py-3 rounded-xl hover:bg-green-800 transition"
                    >
                      Continue Shopping
                    </a>

                  </div>

                ) : (

                  <div className="space-y-6">

                    {cart.map((item) => (

                      <div
                        key={item.name}
                        className="flex items-center gap-6 border-b border-gray-200 pb-6"
                      >

                        <Image
                          src={item.image}
                          alt={item.name}
                          width={100}
                          height={100}
                          className="rounded-xl object-cover"
                        />

                        <div className="flex-1">

                          <h3 className="text-xl font-semibold text-gray-900">
                            {item.name}
                          </h3>

                          <p className="text-green-700 font-semibold mt-1">
                            {item.price}
                          </p>

                          <div className="flex items-center gap-4 mt-4">

                            <button
                              onClick={() => decreaseQuantity(item.name)}
                              className="w-9 h-9 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-900 text-xl font-bold"
                            >
                              −
                            </button>

                            <span className="text-lg font-semibold text-gray-900">
                              {item.quantity}
                            </span>

                            <button
                              onClick={() => increaseQuantity(item.name)}
                              className="w-9 h-9 rounded-full bg-green-700 hover:bg-green-800 text-white text-xl font-bold"
                            >
                              +
                            </button>

                          </div>

                        </div>

                      </div>

                    ))}

                  </div>

                )

              ) : (

                <div>

                  <h2 className="text-3xl font-semibold text-[#1B4D3E] mb-8">
  Delivery Information
</h2>

<div className="space-y-5">

  <div className="grid md:grid-cols-2 gap-5">

    <input
      type="text"
      value={firstName}
      onChange={(e) => setFirstName(e.target.value)}
      placeholder="First Name"
      className="border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-700"
    />

    <input
      type="text"
      value={lastName}
      onChange={(e) => setLastName(e.target.value)}
      placeholder="Last Name"
      className="border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-700"
    />

  </div>

  <input
    type="tel"
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
    placeholder="07XXXXXXXX"
    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-700"
  />

  <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="Email (Optional)"
    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-700"
  />

  <input
    type="text"
    value={county}
    onChange={(e) => setCounty(e.target.value)}
    placeholder="County"
    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-700"
  />

  <input
    type="text"
    value={town}
    onChange={(e) => setTown(e.target.value)}
    placeholder="Town / Estate"
    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-700"
  />

  <textarea
    rows={3}
    value={address}
    onChange={(e) => setAddress(e.target.value)}
    placeholder="Delivery Address"
    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-700"
  />

  <textarea
    rows={3}
    value={notes}
    onChange={(e) => setNotes(e.target.value)}
    placeholder="Order Notes (Optional)"
    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-700"
  />

  {message && (
    <div
      className={`rounded-xl p-4 text-sm font-medium ${
        message.toLowerCase().includes("success")
          ? "bg-green-100 text-green-800"
          : "bg-red-100 text-red-700"
      }`}
    >
      {message}
    </div>
  )}

  <div className="flex gap-4">

    <button
      type="button"
      onClick={() => setIsCheckingOut(false)}
      className="flex-1 border border-green-700 text-green-700 py-4 rounded-xl hover:bg-green-50 transition font-semibold"
    >
      Back to Cart
    </button>

    <button
      type="button"
      onClick={handlePayment}
      disabled={loading}
      className="flex-1 bg-green-700 hover:bg-green-800 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl transition font-semibold"
    >
      {loading ? "Sending STK Push..." : "Continue to Payment"}
    </button>

  </div>

</div>

                </div>

              )}

            </div>

            {/* Right Side */}
            <div className="bg-white rounded-2xl shadow-md p-6 h-fit sticky top-28">

              <h2 className="text-2xl font-semibold text-[#1B4D3E] mb-6">
                Order Summary
              </h2>

              <div className="space-y-4">

                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span>KSh {subtotal}</span>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>Delivery</span>
                  <span>KSh {delivery}</span>
                </div>

                <hr />

                <div className="flex justify-between text-xl font-bold text-[#1B4D3E]">
                  <span>Total</span>
                  <span>KSh {total}</span>
                </div>

              </div>

              {!isCheckingOut && (

                <button
                  onClick={() => setIsCheckingOut(true)}
                  disabled={cart.length === 0}
                  className={`w-full mt-8 py-4 rounded-xl font-semibold transition ${
                    cart.length === 0
                      ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                      : "bg-green-700 text-white hover:bg-green-800"
                  }`}
                >
                  Proceed to Checkout
                </button>

              )}

            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}