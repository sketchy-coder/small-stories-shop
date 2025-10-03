"use client";
import ProductCard from "@/components/ProductCard";
import styles from "@/styles/Home.module.css";
import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { Product } from "@/types/product";
import HeroSlider from "@/components/HeroSlider"; // ✅ Import slider component
import "swiper/css";
import "swiper/css/pagination";


const products: Product[] = [
  { id: 1, name: "Wooden Art Piece", price: 120, description: "Beautiful handmade wooden art piece", currency: "$", images: [{ id: 1, url: "/images/woo.jpg" }]},
  { id: 2, name: "Handmade Vase", price: 80, description: "Elegant handcrafted vase", currency: "$", images: [{ id: 1, url: "/images/wood.jpg" }]},
  { id: 3, name: "Decorative Lamp", price: 150, description: "Artisan decorative lamp", currency: "$", images: [{ id: 2, url: "/images/wooo.jpg" }]},
  { id: 4, name: "Wall Hanging", price: 200, description: "Wall hanging for décor", currency: "$", images: [{ id: 3, url: "/images/img.png" }]},
  { id: 5, name: "Mini Sculpture", price: 95, description: "Miniature sculpture piece", currency: "$", images: [{ id: 1, url: "/images/img1.png" }]},
  { id: 6, name: "Coaster Set", price: 60, description: "Set of handcrafted coasters", currency: "$", images: [{ id: 1, url: "/images/rio.png" }]},
  { id: 7, name: "Sketch Frame", price: 180, description: "Framed sketch artwork", currency: "$", images: [{ id: 1, url: "/images/img2.png" }]},
  { id: 8, name: "Unique Artwork", price: 250, description: "One-of-a-kind artwork", currency: "$", images: [{ id: 1, url: "/images/img3.png" }]},
];

const plainCoasters: Product[] = [
  { id: 101, name: "Plain Coaster 1", price: 40, description: "Customize this coaster with your design.", currency: "$", images: [{ id: 1, url: "/images/coast.jpg" }] },
  { id: 102, name: "Plain Coaster 2", price: 40, description: "Upload your artwork for personalization.", currency: "$", images: [{ id: 1, url: "/images/coast1.jpg" }] },
  { id: 103, name: "Plain Coaster 3", price: 40, description: "Your design, your coaster.", currency: "$", images: [{ id: 1, url: "/images/coast2.jpg" }] },
  { id: 104, name: "Plain Coaster 4", price: 40, description: "Make it special with custom design.", currency: "$", images: [{ id: 1, url: "/images/coast3.jpg" }] },
];

export default function Home() {
  return (
    <>
      <ProtectedRoute>
        <main className={styles.main}>
          <section className="welcome-banner">
            <h1>Welcome to Small Stories!</h1>
            <p>Now you can explore & shop because you’re logged in.</p>
          </section>
        </main>
      </ProtectedRoute>

      {/* ✅ Hero Slider Replaces Old Static Hero */}
      <HeroSlider />

      {/* ✅ Shop by Categories */}
      <section className={styles.categories}>
        <h2>Shop by Categories</h2>
        <div className={styles.categoryGrid}>
          <div className={styles.categoryCard}>
            <img src="/images/coaster.jpg" alt="Coasters" className={styles.categoryImage} />
            <div className={styles.overlay}><span>Coasters</span></div>
          </div>
          <div className={styles.categoryCard}>
            <img src="/images/wallart.jpg" alt="Wall Hanging" className={styles.categoryImage} />
            <div className={styles.overlay}><span>Wall Hanging</span></div>
          </div>
          <div className={styles.categoryCard}>
            <img src="/images/cute.jpg" alt="Mini Wall Art" className={styles.categoryImage} />
            <div className={styles.overlay}><span>Mini Wall Art</span></div>
          </div>
        </div>
      </section>

      {/* ✅ Hot Products */}
      <section className={styles.products}>
        <h2>Hot Products</h2>
        <div className={styles.productGrid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      
      {/* ✅ Pick Yourself Special */}
      <section className={styles.specialSection}>
        <h2>Pick Yourself Special</h2>
        <p className={styles.sectionTagline}>
          Choose a plain coaster & upload your own design to make it truly yours ✨
        </p>
        <div className={styles.productGrid}>
          {plainCoasters.map((coaster) => (
            <div key={coaster.id} className={styles.specialCard}>
              <img src={coaster.images[0].url} alt={coaster.name} className={styles.categoryImage} />
              <h3>{coaster.name}</h3>
              <p>{coaster.currency}{coaster.price}</p>
              <p className={styles.desc}>{coaster.description}</p>
              <label className={styles.uploadLabel}>
                <input type="file" accept="image/*" className={styles.uploadInput} />
                Upload Design
              </label>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
