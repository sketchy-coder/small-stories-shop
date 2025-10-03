import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image"; // ✅ optimized images
import styles from "@/styles/Cart.module.css";

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string; // ✅ always store product.images[0]?.url in cart
};

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) setCartItems(JSON.parse(storedCart));

    // detect mobile screen
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleRemove = (id: number) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const handleQuantityChange = (id: number, quantity: number) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id ? { ...item, quantity } : item
    );
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0)
    return (
      <div className={styles.emptyCart}>
        <h2>Your Cart is Empty</h2>
        <Link href="/products">Continue Shopping</Link>
      </div>
    );

  // ✅ Desktop/Laptop version
  if (!isMobile) {
    return (
      <div className={styles.cartPage}>
        <h1>Shopping Cart</h1>
        <div className={styles.cartContainer}>
          {/* Items */}
          <div className={styles.cartItems}>
            {cartItems.map((item) => (
              <div key={item.id} className={styles.cartRow}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={item.image || "/images/placeholder.png"}
                    alt={item.name}
                    width={80}
                    height={80}
                    className={styles.cartImage}
                  />
                </div>
                <div className={styles.itemInfo}>
                  <h3>{item.name}</h3>
                  <p className={styles.itemPrice}>${item.price.toFixed(2)}</p>
                  <div className={styles.quantityControl}>
                    <button
                      onClick={() =>
                        handleQuantityChange(item.id, Math.max(1, item.quantity - 1))
                      }
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={item.quantity}
                      min="1"
                      onChange={(e) =>
                        handleQuantityChange(item.id, Number(e.target.value))
                      }
                    />
                    <button
                      onClick={() =>
                        handleQuantityChange(item.id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
                <p className={styles.subtotal}>
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                <button
                  className={styles.removeButton}
                  onClick={() => handleRemove(item.id)}
                >
                  ✕
                </button>
              </div>
            ))}
            <Link href="/products" className={styles.continueBtn}>
              ← Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <div className={styles.cartSummary}>
            <h2>Order Summary</h2>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>FREE</span>
            </div>
            <div className={`${styles.summaryRow} ${styles.total}`}>
              <span>Total</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <Link href="/checkout">
              <button className={styles.checkoutButton}>
                Proceed to Checkout
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ✅ Mobile Drawer version
  return (
    <div className={styles.mobileCartOverlay}>
      <div className={styles.mobileCart}>
        <div className={styles.mobileHeader}>
          <h2>Your Cart</h2>
          <button onClick={() => window.history.back()}>×</button>
        </div>
        <div className={styles.mobileItems}>
          {cartItems.map((item) => (
            <div key={item.id} className={styles.mobileRow}>
              <Image
                src={item.image || "/images/placeholder.png"}
                alt={item.name}
                width={60}
                height={60}
                className={styles.cartImage}
              />
              <div>
                <h3>{item.name}</h3>
                <p>
                  ${item.price.toFixed(2)} × {item.quantity}
                </p>
                <p>Total: ${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.mobileSummary}>
          <h3>Total: ${subtotal.toFixed(2)}</h3>
          <Link href="/checkout">
            <button className={styles.checkoutButton}>Checkout</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
