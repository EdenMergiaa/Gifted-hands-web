"use client";

import InquiryForm from "@/components/InquiryForm";
import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ name, email, message });
    alert("Form submitted! (mock)");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="px-4 py-12 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
      <InquiryForm title="Send us a message" />
    </div>
  );
}
