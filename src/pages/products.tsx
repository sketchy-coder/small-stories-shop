import ProductCard from "@/components/ProductCard";
import styles from "@/styles/Products.module.css";
import { Product } from "@/types/product";


const products = [
  {
    id: 1,
    name: "Wooden Art Piece",
    description: "Beautiful handmade wooden art piece",
    price: 120,
    currency: "USD",
    images: [{ id: 1, url: "/images/woo.jpg" }],
  },
  {
    id: 2,
    name: "Handmade Vase",
    description: "Elegant handcrafted vase",
    price: 80,
    currency: "USD",
    images: [{ id: 2, url: "/images/wood.jpg" }],
  },
  {
    id: 3,
    name: "Decorative Lamp",
    description: "Artisan decorative lamp",
    price: 150,
    currency: "USD",
    images: [{ id: 1, url: "/images/wooo.jpg" }],
  },
  {
    id: 4,
    name: "Wall Hanging",
    description: "Wall hanging for décor",
    price: 200,
    currency: "USD",
    images: [{ id: 1, url: "/images/img.png" }],
  },
  {
    id: 5,
    name: "Mini Sculpture",
    description: "Miniature sculpture piece",
    price: 95,
    currency: "USD",
    images: [{ id: 1, url: "/images/img1.png" }],
  },
  {
    id: 6,
    name: "Coaster Set",
    description: "Set of handcrafted coasters",
    price: 60,
    currency: "USD",
    images: [{ id: 1, url: "/images/rio.png" }],
  },
  {
    id: 7,
    name: "Sketch Frame",
    description: "Framed sketch artwork",
    price: 180,
    currency: "USD",
    images: [{ id: 1, url: "/images/img2.png" }],
  },
  {
    id: 8,
    name: "Unique Artwork",
    description: "One-of-a-kind artwork",
    price: 250,
    currency: "USD",
    images: [{ id: 1, url: "/images/img3.png" }],
  },
];

export default function Products() {
  return (
    <div className={styles.container}>
      <h1>All Products</h1>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}