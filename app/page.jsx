"use client";

import { useState } from "react";
import "./globals.css";

export default function Page() {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError(false);

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setSuccess(true);
        setFormData({ name: "", email: "", company: "", message: "" });
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="bg-gradient-to-b from-[#FFF5E5] to-[#FFEAC3] text-[#3A3A3A] font-['Baloo_Bhaina_2']"
      style={{ maxWidth: "1300px", margin: "0 auto" }}
    >
      {/* Hero Section */}
      <section
        className="flex flex-col items-center text-center py-[80px]"
        style={{ animation: "fadeIn 1s ease-in-out" }}
      >
        <div className="mb-4">
          {/* Illustration can be an SVG of swirling noodles */}
          <img src="/hero-illustration.png" alt="Maggi Illustration" className="max-w-[300px]" />
        </div>
        <h1 className="text-[64px] font-bold">
          Quick, Delicious <span className="text-[#FF7F2A]">Maggi Meals</span> Delivered to Your Door
        </h1>
        <p className="text-[#6E6E6E] text-lg">
          Busy life? Savor the taste of convenience and nostalgia with Maggi products and exclusive quick-meal bundles.
        </p>
        <div className="flex gap-4 mt-6">
          <button className="px-8 py-3 bg-[#FF7F2A] text-white rounded-lg">Shop Now</button>
          <button className="px-8 py-3 bg-[#FFD700] text-white rounded-lg">Explore Recipes</button>
        </div>
        <ul className="mt-8 text-sm text-[#6E6E6E]">
          <li>⭐ Loved by 1M+ Maggi fans</li>
          <li>🌟 4.9/5 customer satisfaction</li>
          <li>🚚 Same-day delivery</li>
        </ul>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6 py-[80px]">
        {[
          {
            icon: "🍜",
            title: "Exclusive Maggi Varieties",
            description: "Explore a curated selection of Maggi noodles, sauces, and more. From classic favorites to regional flavors, we have it all under one roof.",
            metric: "30+ unique products",
          },
          {
            icon: "⏱️",
            title: "Ready in Minutes",
            description: "Perfect for busy schedules! All products are designed for quick-prep, ensuring you can enjoy a delicious meal in less than 5 minutes.",
            metric: "5-min meal solutions",
          },
          {
            icon: "💡",
            title: "Exclusive Recipe Ideas",
            description: "Get inspired with step-by-step recipes tailored to Maggi products. Whip up restaurant-level meals with ease, even on a tight schedule.",
            metric: "100+ unique recipes",
          },
        ].map(({ icon, title, description, metric }, index) => (
          <div
            key={index}
            className="p-6 rounded-xl bg-white shadow-md hover:shadow-lg transition-shadow"
          >
            <div className="text-[40px]">{icon}</div>
            <h2 className="text-[40px] font-bold mt-4">{title}</h2>
            <p className="text-[#6E6E6E] mt-2">{description}</p>
            <p className="text-sm font-bold text-[#29D9C2] mt-4">{metric}</p>
          </div>
        ))}
      </section>

      {/* Quick Recipes Section */}
      <section className="py-[80px] bg-[#FFD700]">
        <h2 className="text-[40px] font-bold text-center text-white">Quick Recipes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 px-6">
          {[
            {
              name: "Cheesy Maggi Delight",
              time: "10 mins",
              ingredients: ["Maggi Masala Noodles", "Cheddar Cheese", "Milk"],
              steps: [
                "Boil Maggi with seasoning",
                "Add cheese and milk",
                "Mix and enjoy!",
              ],
            },
            {
              name: "Veggie Maggi Stir-Fry",
              time: "12 mins",
              ingredients: ["Maggi Veg Atta Noodles", "Mixed Vegetables", "Soy Sauce"],
              steps: [
                "Cook Maggi noodles",
                "Stir-fry veggies",
                "Combine and season",
              ],
            },
          ].map((recipe, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-[24px] font-bold">{recipe.name}</h3>
              <p className="text-sm text-[#6E6E6E] mt-2">Prep Time: {recipe.time}</p>
              <ul className="list-disc ml-4 mt-4 text-sm">
                {recipe.ingredients.map((ingredient, i) => (
                  <li key={i} className="text-[#3A3A3A]">{ingredient}</li>
                ))}
              </ul>
              <ol className="list-decimal ml-4 mt-4 text-sm">
                {recipe.steps.map((step, i) => (
                  <li key={i} className="text-[#3A3A3A]">{step}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-[80px] px-6">
        <h2 className="text-[40px] font-bold text-center">Contact Us</h2>
        <form onSubmit={handleSubmit} className="max-w-[600px] mx-auto mt-10 space-y-6">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full p-4 border border-gray-300 rounded-lg"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full p-4 border border-gray-300 rounded-lg"
            required
          />
          <textarea
            name="message"
            placeholder="Message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full p-4 border border-gray-300 rounded-lg"
            required
          ></textarea>
          <button
            type="submit"
            className={`px-8 py-3 rounded-lg text-white ${loading ? "bg-gray-400" : "bg-[#FF7F2A]"} transition-colors`}
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
          {success && <p className="text-[#4CAF50]">Message sent successfully!</p>}
          {error && <p className="text-[#E63946]">Oops! Something went wrong.</p>}
        </form>
      </section>
    </div>
  );
}