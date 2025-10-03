import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Chatbot from "./Chatbot";
import Login from "@/pages/login";
import styles from "@/styles/Layout.module.css";
import { FiUser, FiSearch, FiShoppingCart, FiHome } from "react-icons/fi";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showLogin, setShowLogin] = useState(false);

  const router = useRouter();
  const hideLayout =
    router.pathname === "/login" || router.pathname === "/signup";

  // ✅ Update cart count from localStorage
  useEffect(() => {
    const updateCartCount = () => {
      const storedCart = localStorage.getItem("cart");
      if (storedCart) {
        const cart = JSON.parse(storedCart);
        const total = cart.reduce(
          (acc: number, item: any) => acc + item.quantity,
          0
        );
        setCartCount(total);
      } else {
        setCartCount(0);
      }
    };

    updateCartCount();
    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  return (
    <div className={styles.container}>
      {/* ✅ Header */}
      {!hideLayout && (
        <header className={styles.header}>
  <div className={styles.headerLeft}>
    {/* Sidebar toggle */}
    <button
      className={styles.menuBtn}
      onClick={() => setSidebarOpen((s) => !s)}
      aria-label="Toggle Menu"
    >
      ☰
    </button>

    {/* ✅ Home icon beside brand */}
    <Link href="/" className={styles.iconWrapper}>
      <FiHome size={22} />
    </Link>

    {/* Brand */}
    <Link href="/" className={styles.brandWrapper}>
      <img
        src="/images/logo.jpg"
        alt="Small Stories Logo"
        className={styles.logo}
      />
      <div className={styles.brandText}>
        <span className={styles.brandName}>Small Stories</span>
      </div>
    </Link>
  </div>

  {/* Desktop Nav */}
  <nav className={styles.desktopNav}>
    <ul>
      {/* your dropdowns... */}
    </ul>
  </nav>

  {/* ✅ Header Icons (login before search) */}
  <nav className={styles.headerIcons}>
    <button
      className={styles.iconWrapper}
      onClick={() => setShowLogin(true)}
    >
      <FiUser size={22} />
    </button>

    <button
      className={styles.iconWrapper}
      onClick={() => setSearchOpen(true)}
    >
      <FiSearch size={22} />
    </button>

    <Link href="/cart" className={styles.iconWrapper}>
      <FiShoppingCart size={22} />
      {cartCount > 0 && (
        <span className={styles.cartBadge}>{cartCount}</span>
      )}
    </Link>
  </nav>
</header>

      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div className={styles.searchOverlay}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
            autoFocus
          />
          <button
            onClick={() => setSearchOpen(false)}
            className={styles.closeSearch}
          >
            ×
          </button>
        </div>
      )}

      {!hideLayout && sidebarOpen && <>{/* sidebar */}</>}

      {/* Main Content */}
      <div className={styles.container}>
        <main className={styles.main}>{children}</main>
      </div>

      {/* Footer */}
      {!hideLayout && (
        <footer className={styles.footer}>
          <div className={styles.footerTop}>
            <div className={styles.footerLeft}>
              <div className={styles.brandSection}>
                <h3>Small Stories</h3>
                <p>Handcrafted wooden art, wall hangings & unique creations.</p>
              </div>

              <div className={styles.linkSection}>
                <div className={styles.footerColumn}>
                  <h4>HELP</h4>
                  <ul>
                    <li><Link href="/shipping">Shipping Information</Link></li>
                    <li><Link href="/returns">Returns & Exchanges</Link></li>
                    <li><Link href="/tracking">Order Tracking</Link></li>
                    <li><Link href="/faqs">FAQs</Link></li>
                    <li><Link href="/contact">Contact Us</Link></li>
                  </ul>
                </div>

                <div className={styles.footerColumn}>
                  <h4>ABOUT US</h4>
                  <ul>
                    <li><Link href="/about">Our Story</Link></li>
                    <li><Link href="/sustainability">Sustainability</Link></li>
                    <li><Link href="/craftsmanship">Craftsmanship</Link></li>
                    <li><Link href="/responsibility">Social Responsibility</Link></li>
                  </ul>
                </div>

                <div className={styles.footerColumn}>
                  <h4>POLICIES</h4>
                  <ul>
                    <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                    <li><Link href="/terms">Terms & Conditions</Link></li>
                    <li><Link href="/refund-policy">Refund Policy</Link></li>
                    <li><Link href="/cancellation">Cancellation Policy</Link></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className={styles.connectSection}>
              <h4>STAY CONNECTED</h4>
              <p>Sign up for our newsletter to receive updates, offers, and stories.</p>
              <form className={styles.subscribeForm}>
                <input type="email" placeholder="Your E-Mail" required />
                <button type="submit">→</button>
              </form>
              <div className={styles.socials}>
                <a href="https://youtube.com/" target="_blank"><FaYoutube /></a>
                <a href="https://instagram.com/the_sketchiest_" target="_blank"><FaInstagram /></a>
                <a href="https://facebook.com" target="_blank"><FaFacebookF /></a>
                <a href="https://pinterest.com" target="_blank"><FaPinterestP /></a>
                <a href="https://twitter.com" target="_blank"><FaTwitter /></a>
                <a href="https://linkedin.com" target="_blank"><FaLinkedinIn /></a>
              </div>
            </div>
          </div>

          <div className={styles.bottomBar}>
            <p>© {new Date().getFullYear()} Small Stories. Crafted with ❤️ in India.</p>
          </div>
        </footer>
      )}

      {/* Chatbot */}
      {!hideLayout && <Chatbot />}

      {/* ✅ Login Modal */}
      {showLogin && (
        <Login
          onClose={() => setShowLogin(false)}
          onContinue={() => setShowLogin(false)}
          showOffer={false} // no offer in header login
        />
      )}
    </div>
  );
}
