// pages/products/[id].tsx
import { GetServerSideProps } from "next";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import styles from "@/styles/ProductDetail.module.css";
import { Product } from "@/types/product";

type Props = {
  product: Product | null;
};

export default function ProductDetail({ product }: Props) {
  const router = useRouter();
  const [mainImage, setMainImage] = useState<string>("");

  useEffect(() => {
    if (product?.images?.length) {
      setMainImage(product.images[0].url); // ✅ show first image initially
    }
  }, [product]);

  if (!product) return <div className={styles.notFound}>Product not found</div>;

  const handleAddToCart = () => {
    const storedCart = localStorage.getItem("cart");
    const cart = storedCart ? JSON.parse(storedCart) : [];

    const existingIndex = cart.findIndex((item: any) => item.id === product.id);
    if (existingIndex !== -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        currency: product.currency,
        quantity: 1,
        image: product.images[0]?.url || "",
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
    router.push("/cart");
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        {/* Left: Images */}
        <div className={styles.imageGallery}>
          <img
            src={mainImage}
            alt={product.name}
            className={styles.mainImage}
          />
          <div className={styles.thumbnailRow}>
            {product.images.map((img) => (
              <img
                key={img.id}
                src={img.url}
                alt={product.name}
                className={`${styles.thumbnail} ${
                  img.url === mainImage ? styles.active : ""
                }`}
                onClick={() => setMainImage(img.url)} // ✅ Switch main image
              />
            ))}
          </div>
        </div>

        {/* Right: Details */}
        <div className={styles.details}>
          <h1 className={styles.name}>{product.name}</h1>
          <p className={styles.price}>
            {product.currency} {product.price}
          </p>
          <p className={styles.description}>{product.description}</p>

          {/* ✅ More Product Information */}
          <div className={styles.highlights}>
            <h3>Highlights</h3>
            <ul>
              <li>Material: Premium Rosewood</li>
              <li>Crafted by skilled artisans</li>
              <li>Eco-friendly & sustainable</li>
              <li>Perfect for home décor & gifting</li>
              <li>Durable polished finish</li>
              <li>Size: 10cm x 10cm</li>
              <li>Weight: 250g</li>
            </ul>
          </div>

          {/* ✅ Add to Cart */}
          <div className={styles.actions}>
            <button onClick={handleAddToCart} className={styles.addBtn}>
              🛒 Add to Cart
            </button>
          </div>

          {/* ✅ Additional Product Info */}
          <div className={styles.additionalInfo}>
            <h3>Product Information</h3>
            <p>
              All our products are handmade with love by local artisans. Each
              piece is unique, showcasing traditional craftsmanship with a
              modern twist.
            </p>
            <ul>
              <li>📦 Free shipping on orders above $100</li>
              <li>⏳ Delivery within 5–7 business days</li>
              <li>♻️ Eco-friendly & safe packaging</li>
              <li>🔒 Secure online payment</li>
              <li>✅ 7-day easy return policy</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params!;
  try {
    const res = await fetch(`http://localhost:3000/api/products/${id}`);
    if (!res.ok) throw new Error("Failed to fetch product");
    const product = await res.json();
    return { props: { product } };
  } catch (error) {
    console.error(error);
    return { props: { product: null } };
  }
};
