"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";

interface Product {
  id: number;
  name: string;
  description: string;
  images?: string[];
}

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);

    try {
      const res = await fetch(
        `http://localhost:8000/api/products?search=${query}`
      );
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto my-8">
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-grow border border-gray-300 rounded-md px-4 py-2 focus:ring-offset-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Search
        </button>
      </form>

      {loading && <p className="mt-4 text-gray-600">Loading...</p>}
      {!loading && results.length === 0 && query.trim() && (
        <p className="mt-4 text-gray-500">No products found.</p>
      )}
      {results.length > 0 && (
        <ul className="mt-4 border-t border-gray-200">
          {results.map((product) => (
            <li key={product.id} className="py-2 border-b border-gray-100">
              <Link
                href={`/products/${product.id}`}
                className="block hover:bg-gray-100 hover:text-black p-2 rounded items-center gap-2 "
              >
                <div>
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-sm text-gray-600">{product.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
