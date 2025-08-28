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
  specifications: Record<string, string>;
  images: string[];
  pdf?: string;
}

export default function ProductPage() {
  const Params = useParams<{ id: string }>();
  const id = Number(Params.id);

  const [product, setProducts] = useState<Product | null>(null);

  useEffect(() => {
    if (!id) return;
    api
      .get(`/products/${id}`)
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) return <p>Loading...</p>;
  return (
    <div className="px-4 py-12 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">{product.name}</h1>
      <p className="text-blue-600 font-bold mb-6">{product.price}</p>

      {/* Image gallery*/}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {product.images.map((img, idx) => (
          <div key={idx} className="relative w-full h-64">
            <Image
              src={img.startsWith("/") ? img : `/${img}`}
              alt={`${product.name} ${idx}`}
              fill
              className="object-cover rounded-lg"
            />
          </div>
        ))}
      </div>

      {/* Description */}
      <p className="mb-6">{product.description}</p>

      {/* Specifications Table */}
      <table className="table-auto border border-gray-300 mb-6 w-full">
        <tbody>
          {Object.entries(product.specifications || {}).map(([key, value]) => (
            <tr key={key} className="border-b border-gray-200">
              <td className="px-4 py-2 font-semibold">{key}</td>
              <td className="px-4 py-2">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PDF Download */}
      {product.pdf && (
        <Link
          href={product.pdf}
          target="_blank"
          className="text-white bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
        >
          Download PDF
        </Link>
      )}
      <InquiryForm productId={product.id} />
    </div>
  );
}
