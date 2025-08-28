"use client";

import { getDefaultAutoSelectFamilyAttemptTimeout } from "net";
import Image from "next/image";
import Link from "next/link";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
}

const mockProducts: Product[] = [
  {
    id: 1,
    name: "X-Ray Machine",
    price: "$12,000",
    image: "/x-ray.png",
  },
  {
    id: 2,
    name: "Lab Microscope",
    price: "$3,500",
    image: "/labMicroscope.jpg",
  },
  {
    id: 3,
    name: "Ultrasound Device",
    price: "$8,900",
    image: "/ultrasound.jfif",
  },
  { id: 4, name: "ECG Machine", price: "$2,700", image: "/Ece.jfif" },
];

export default function FeaturedCarousel() {
  return (
    <section className="my-12 px-4">
      <h2 className="text-2xl font-bold mb-6 text-center">Featured Products</h2>
      <div className="flex overflow-x-auto space-x-6 pb-4 scrollbar-hide">
        {mockProducts.map((product) => (
          <div
            key={product.id}
            className="min-w-[250px] bg-white rounded-lg shadow-md overflow-hidden flex-shrink-0 cursor-pointer transform hover:scale-105 transition-transform duration-200"
          >
            <div className="relative w-full h-48">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg text-black">
                {product.name}
              </h3>
              <p className="text-blue-600 font-bold ">{product.price}</p>
              <Link
                href={`/products/${product.id}`}
                className="my-2 inline-block text-sm text-white bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
              >
                View
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
