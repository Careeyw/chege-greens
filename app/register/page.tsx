"use client";

import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-green-50 flex items-center justify-center px-6">

      <div className="bg-white rounded-3xl shadow-xl p-10 w-full max-w-lg">

        <h1 className="text-4xl font-bold text-center text-[#1B4D3E]">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mt-3">
          Join Chege Greens and enjoy fresh produce delivered to your doorstep.
        </p>

        <form className="mt-8 space-y-5">

          <div className="grid grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="First Name"
              className="border rounded-xl px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <input
              type="text"
              placeholder="Last Name"
              className="border rounded-xl px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
            />

          </div>

          <input
            type="email"
            placeholder="Email Address"
            className="border rounded-xl px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="border rounded-xl px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="password"
            placeholder="Password"
            className="border rounded-xl px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="border rounded-xl px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <button
            type="submit"
            className="w-full bg-[#1B4D3E] text-white py-3 rounded-xl hover:bg-green-700 transition"
          >
            Create Account
          </button>

        </form>

        <p className="text-center mt-6 text-gray-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-green-700 font-semibold"
          >
            Login
          </Link>
        </p>

      </div>

    </main>
  );
}