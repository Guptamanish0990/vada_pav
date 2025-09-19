// src/pages/Home.js
import React, { useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Clock, ChefHat, Award, Star, MapPin } from "lucide-react";
import { streetFoods } from "../services/productService";
import ProductCard from "../components/product/ProductCard";
import { Link } from "react-router-dom";
import "./Home.css";
import "./home-sections.css";

function pickRandom(arr, n) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

export default function Home() {
  const best = streetFoods.filter((f) => f.isBestseller);
  const RANDOM_COUNT = 6; // set to 9 if you prefer
  const randomPicks = useMemo(() => pickRandom(streetFoods, RANDOM_COUNT), []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-red-50">
      <Helmet>
        <title>Wada Pav – Authentic Mumbai Street Food</title>
        <meta
          name="description"
          content="Experience Mumbai street food delivered hot in ~30 mins."
        />
        <meta property="og:title" content="Wada Pav" />
        <meta property="og:site_name" content="Wada Pav" />
        <meta property="og:type" content="website" />
        {/* Put this image in /public/ as og-cover.jpg */}
        <meta property="og:image" content="/og-cover.jpg" />
      </Helmet>

      {/* Hero */}
      <div className="hero relative bg-gradient-to-r from-orange-500 via-red-500 to-pink-600 text-white overflow-hidden">
        <div className="overlay absolute inset-0 bg-black/20" />
        <div className="inner container-7xl relative mx-auto px-4 py-28">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">WadaPav 🥪</h1>
            <h2 className="text-2xl md:text-4xl font-bold mb-4">
              Authentic Mumbai Street Food
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-orange-100">
              सड़क का स्वाद, घर तक पहुंचाया जाए!
            </p>
            <p className="text-lg md:text-xl mb-12 text-orange-200 max-w-2xl mx-auto">
              Experience the authentic flavors of Mumbai's bustling streets,
              delivered fresh to your doorstep
            </p>

            <div className="cta flex flex-col md:flex-row items-center justify-center gap-4">
              <Link to="/products" className="btn-primary">
                Order Now 🛍️
              </Link>
              <div className="hero-pills flex items-center gap-3">
                <div className="pill">
                  <MapPin size={18} />
                  <span>Mumbai Wide Delivery</span>
                </div>
                <div className="pill">
                  <Clock size={18} />
                  <span>30 Min Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <section className="stats-section">
        <div className="container-7xl stats-grid">
          <div className="stat stat--o">
            <div className="stat-title">1000+</div>
            <div className="stat-note">Happy Customers</div>
          </div>
          <div className="stat stat--r">
            <div className="stat-title">4.8★</div>
            <div className="stat-note">Average Rating</div>
          </div>
          <div className="stat stat--g">
            <div className="stat-title">30min</div>
            <div className="stat-note">Delivery Time</div>
          </div>
          <div className="stat stat--b">
            <div className="stat-title">50+</div>
            <div className="stat-note">Menu Items</div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="why-section">
        <div className="container-7xl">
          <div className="section-head">
            <h2>Why Choose WadaPav?</h2>
            <p>Mumbai ki asli street food ka mazaa</p>
          </div>

          <div className="grid grid-3">
            <div className="why-card">
              <div className="badge badge--orange">
                <Clock className="text-white" size={40} />
              </div>
              <h3>Fresh & Fast</h3>
              <p>Made fresh with authentic ingredients and delivered hot within 30 minutes</p>
            </div>

            <div className="why-card">
              <div className="badge badge--red">
                <ChefHat className="text-white" size={40} />
              </div>
              <h3>Authentic Taste</h3>
              <p>Original Mumbai street food recipes passed down through generations</p>
            </div>

            <div className="why-card">
              <div className="badge badge--amber">
                <Award className="text-white" size={40} />
              </div>
              <h3>Quality Assured</h3>
              <p>100% pure vegetarian ingredients with top hygiene</p>
            </div>
          </div>
        </div>
      </section>

      {/* Random Picks */}
      <section className="bestsellers">
        <div className="container-7xl">
          <div className="section-head">
            <h2>Today’s Picks</h2>
            <p>Har refresh par naye-naye items ✨</p>
          </div>

          <div className="grid grid-3 md:grid-4">
            {randomPicks.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bestsellers">
        <div className="container-7xl">
          <div className="section-head">
            <h2>Mumbai's Most Loved Street Food</h2>
            <p>Taste the authentic flavors that make Mumbai special</p>
          </div>

          <div className="grid grid-4">
            {best.map((b) => (
              <ProductCard key={b.id} product={b} />
            ))}
          </div>

          <div className="center" style={{ marginTop: "3rem" }}>
            <Link to="/products" className="btn-gradient">
              View Full Menu →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container-7xl">
          <div className="section-head">
            <h2>What Our Customers Say</h2>
            <p>Real reviews from real Mumbai food lovers</p>
          </div>

          <div className="grid grid-3">
            {[
              {
                name: "Priya Sharma",
                rating: 5,
                comment:
                  "Best vada pav in Mumbai! Tastes exactly like Dadar station wala. Will order again!",
                location: "Andheri",
              },
              {
                name: "Rahul Mehta",
                rating: 5,
                comment:
                  "The pav bhaji is incredible! Rich, buttery, and delivered hot. Highly recommended!",
                location: "Bandra",
              },
              {
                name: "Sneha Patel",
                rating: 5,
                comment:
                  "Finally found authentic Mumbai street food! The pani puri was perfect. 10/10!",
                location: "Juhu",
              },
            ].map((r, i) => (
              <div key={i} className="testimonial-card">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(r.rating)].map((_, j) => (
                    <Star key={j} size={16} className="text-yellow-400" fill="currentColor" />
                  ))}
                </div>
                <p className="quote">"{r.comment}"</p>
                <div className="font-medium">
                  {r.name}{" "}
                  <span className="text-sm" style={{ color: "#6b7280" }}>
                    – {r.location}, Mumbai
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
