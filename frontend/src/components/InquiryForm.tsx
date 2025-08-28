"use client";
import { useState } from "react";

interface InquiryFormProps {
  productId?: number;
  title?: string;
}

export default function InquiryForm({ productId, title }: InquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ productId, name, email, message });
    alert("Inquiry submitted! (mock)");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    // 👈 you must return JSX here!
    <form
      onSubmit={handleSubmit}
      className="mt-8 p-4 border rounded-lg shadow-md bg-gray-50"
    >
      <h2 className="text-xl font-semibold mb-4 text-black">
        {title || "Inquire about this product"}
      </h2>

      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-2 border rounded mb-3 text-black"
        required
      />

      <input
        type="email"
        placeholder="Your Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full p-2 border rounded mb-3 text-black"
        required
      />

      <textarea
        placeholder="Your Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full p-2 border rounded mb-3 text-black"
        rows={4}
        required
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Submit Inquiry
      </button>
    </form>
  );
}
