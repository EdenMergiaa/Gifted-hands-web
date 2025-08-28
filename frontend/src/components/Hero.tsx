"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full h-[70vh] md:h-[80vh] flex items-center justify-center bg-gray-100">
      {/* Background Image  */}
      <img
        src="/hero-medical.jpeg"
        alt="Hero Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* <Image
        src="/hero-medical.jpeg"
        alt="Hero Background"
        fill
        className="object-cover -z-10"
      /> */}

      {/* overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      {/* text */}
      <div className="relative text-center text-white px-4">
        <h1 className="text-3xl md:text-5x1 font-bold mb-4">
          Trusted Medical Equipment for Your Facility
        </h1>
        <p className="text-sm md:text-lg mb-6">
          High-quality imaging, lab, and surgical tools delivered worldwide.
        </p>
        <Link
          href="/products"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold"
        >
          Explore Products
        </Link>
      </div>
    </section>
  );
}
