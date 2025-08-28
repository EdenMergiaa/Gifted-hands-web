"use client";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import InquiryForm from "@/components/InquiryForm";
import api from "@/app/utils/api";

interface Product {
  id: number;
  name: string;
  price: string;
  description: string;
  category_id: number;
  images: string[];
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products")
      .then((res) => res.json())
      .then((res) => setProducts(res))
      .catch((err) => console.error(err));
  }, []);
  return (
    <div className="px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      <ul className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 text-black">
        {products.map((prod) => (
          <Link key={prod.id} href={`/products/${prod.id}`}>
            <li
              key={prod.id}
              className="bg-white shadow-md rounded-lg p-4 flex items-center justify-center cursor-pointer transform hover:scale-105 transition-transform duration-200 "
            >
              <div className="relative w-full h-48 mb-4">
                <Image
                  src="/x-ray.png"
                  alt={prod.name}
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
              <h2 className="font-semibold">{prod.name}</h2>
            </li>
          </Link>
        ))}
      </ul>
    </div>
  );

  // return (
  //   <div>
  //     <h1>Products</h1>
  //     <ul>
  //       {products.map((prod) => (
  //         <li key={prod.id}>{prod.name}</li>
  //       ))}
  //     </ul>
  //   </div>
  // );
}
