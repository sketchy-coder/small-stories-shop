import Link from "next/link";
import Image from "next/image";
import styles from "@/styles/ProductCard.module.css";
import { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  const handleAddToCart = () => {
    const storedCart = localStorage.getItem("cart");
    let cart = storedCart ? JSON.parse(storedCart) : [];

    const existing = cart.find((item: any) => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.images[0]?.url || "/images/placeholder.png", // ✅ store correct image
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  return (
    <div className={styles.card}>
      {/* Image */}
      <Link href={`/products/${product.id}`}>
        <div className={styles.imageWrapper}>
          <Image
            src={product.images[0]?.url || "/images/placeholder.png"}
            alt={product.name}
            width={220}
            height={220}
            className={styles.ProductImage}
          />
        </div>
      </Link>

      {/* Name & Price */}
      <h3 className="mt-3 font-semibold">{product.name}</h3>
      <p className="text-gray-600">
        {product.currency} {product.price}
      </p>
   </div>
  )};