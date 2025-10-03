// pages/checkout.tsx
import { useEffect, useState } from "react";
import Head from "next/head";
import AddressForm from "@/components/AddressForm";
import SavedAddress from "@/components/SavedAddress";
import PaymentOptions from "@/components/PaymentOptions";
import styles from "@/styles/Checkout.module.css";
import Login from "@/pages/login";
import { useRouter } from "next/router";
import Script from "next/script";

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

type Address = {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  pincode: string;
  city: string;
  state: string;
  building: string;
  street: string;
  landmark?: string;
  type: "home" | "office";
  isDefault?: boolean;
};

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressIdx, setSelectedAddressIdx] = useState<number | null>(null);
  const [deliveryMethod, setDeliveryMethod] = useState<"home" | "store">("home");
  const [paymentMethod, setPaymentMethod] = useState<string>("upi");
  const [upiOption, setUpiOption] = useState<string>("gpay");
  const [step, setStep] = useState<1 | 2>(1);
  const [showLogin, setShowLogin] = useState(false);
  const router = useRouter();

  // load cart + saved addresses
  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) setCartItems(JSON.parse(storedCart));
    const savedAddr = localStorage.getItem("addresses");
    if (savedAddr) setAddresses(JSON.parse(savedAddr));
  }, []);

  // persist addresses
  useEffect(() => {
    localStorage.setItem("addresses", JSON.stringify(addresses));
  }, [addresses]);

  const subtotal = cartItems.reduce((s, it) => s + it.price * it.quantity, 0);
  const discount = 50;
  const platformFee = 20;
  const total = subtotal - discount + platformFee;

  function handleAddAddress(addr: Address) {
    const updated = [...addresses];
    if (addr.isDefault) updated.forEach((a) => (a.isDefault = false));
    updated.push(addr);
    setAddresses(updated);
    setSelectedAddressIdx(updated.length - 1);
  }

  function handleRemoveAddress(index: number) {
    const updated = addresses.filter((_, i) => i !== index);
    setAddresses(updated);
    setSelectedAddressIdx((prev) => {
      if (prev === null) return null;
      if (index === prev) return null;
      if (index < prev) return prev - 1;
      return prev;
    });
  }

  function handleSetDefault(index: number) {
    const updated = addresses.map((a, i) => ({ ...a, isDefault: i === index }));
    setAddresses(updated);
    setSelectedAddressIdx(index);
  }

  function handleUPIPayment() {
    if (selectedAddressIdx === null) {
      alert("Please add/select a shipping address.");
      return;
    }
    setStep(2);
  }

  // ---------------- Payment Handler ----------------
  async function handlePayment() {
    try {
      const response = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total }),
      });

      const data = await response.json();
      if (!data.id) {
        alert("Error creating Razorpay order");
        return;
      }

      const options: any = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: data.currency,
        name: "Small Stories",
        description: "Order Payment",
        order_id: data.id,
        handler: function (response: any) {
          console.log("✅ Payment Success:", response);
          localStorage.setItem("paymentId", response.razorpay_payment_id);
          router.push("/order-success");
        },
        prefill: {
          email: addresses[selectedAddressIdx!]?.email,
          contact: addresses[selectedAddressIdx!]?.phone,
        },
        theme: { color: "#3399cc" },
        method: { upi: true },
        config: {
          display: {
            blocks: {
              upi: {
                name: "UPI Options",
                instruments: [
                  { method: "upi", apps: ["phonepe", "googlepay", "paytm"] },
                ],
              },
            },
            sequence: ["block.upi"],
          },
        },
      };

      const razorpay = new (window as any).Razorpay(options);
      razorpay.open();
    } catch (err) {
      console.error("❌ Payment Error:", err);
      alert("Payment failed. Try again.");
    }
  }

  return (
    <>
      <Head>
        <title>Checkout • Small Stories</title>
      </Head>

      {/* Load Razorpay SDK */}
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />

      <div className={styles.pageWrap}>
        <div className={styles.container}>
          {/* LEFT SIDE */}
          <div className={styles.leftCard}>
            <h1 className={styles.title}>Checkout</h1>

            {/* Steps */}
            <div className={styles.steps}>
              <div className={`${styles.step} ${step === 1 ? styles.active : ""}`}>Address</div>
              <div className={styles.line}></div>
              <div className={`${styles.step} ${step === 2 ? styles.active : ""}`}>Payment</div>
              <div className={styles.line}></div>
              <div className={styles.step}>Review</div>
            </div>

            {/* Shipping Method (only in step 2) */}
            {step === 2 && (
              <section className={styles.section}>
                <h3 className={styles.sectionTitle}>Shipping Method</h3>
                <div className={styles.deliveryTabs}>
                  <button
                    className={deliveryMethod === "home" ? styles.activeTab : styles.tab}
                    onClick={() => setDeliveryMethod("home")}
                  >
                    Home Delivery
                    <div className={styles.tabSub}>Get your product delivered to your home</div>
                  </button>
                  <button
                    className={deliveryMethod === "store" ? styles.activeTab : styles.tab}
                    onClick={() => setDeliveryMethod("store")}
                  >
                    Pick from nearby store
                    <div className={styles.tabSub}>Collect your order from a store of your choice</div>
                  </button>
                </div>
              </section>
            )}

            {/* Saved Addresses */}
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Select your shipping address</h3>
              {addresses.length > 0 ? (
                <div className={styles.savedList}>
                  {addresses.map((a, i) => (
                    <SavedAddress
                      key={i}
                      address={a}
                      isSelected={selectedAddressIdx === i}
                      onSelect={() => setSelectedAddressIdx(i)}
                      onRemove={() => handleRemoveAddress(i)}
                      onSetDefault={() => handleSetDefault(i)}
                    />
                  ))}
                </div>
              ) : (
                <div className={styles.emptyNote}>No saved address — add a new one below.</div>
              )}
            </section>

            {/* Address Form */}
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Add new address</h3>
              <AddressForm onAdd={handleAddAddress} />
            </section>

            {step === 1 && (
              <button className={styles.placeBtn} onClick={handleUPIPayment}>
                Proceed to Payment →
              </button>
            )}

            {/* Payment Options */}
            {step === 2 && selectedAddressIdx !== null && (
              <section className={styles.section}>
                <h3 className={styles.sectionTitle}>Payment method</h3>
                <PaymentOptions
                  value={paymentMethod}
                  onChange={setPaymentMethod}
                  upiOption={upiOption}
                  onUpiChange={setUpiOption}
                />
              </section>
            )}
          </div>

          {/* RIGHT SIDE */}
          <aside className={styles.rightCard}>
            <div className={styles.summaryBox}>
              <h3>Order Summary</h3>
              <div className={styles.items}>
                {cartItems.map((it) => (
                  <div className={styles.itemRow} key={it.id}>
                    <img src={it.image} alt={it.name} />
                    <div className={styles.itemMeta}>
                      <div className={styles.itemName}>{it.name}</div>
                      <div className={styles.itemQty}>Qty: {it.quantity}</div>
                    </div>
                    <div className={styles.itemPrice}>₹{it.price * it.quantity}</div>
                  </div>
                ))}
              </div>

              <div className={styles.break} />
              <div className={styles.summaryDetails}>
                <div className={styles.summaryRow}><span>Total MRP</span><span>₹{subtotal}</span></div>
                <div className={styles.summaryRow}><span>Offer discount</span><span>-₹{discount}</span></div>
                <div className={styles.summaryRow}><span>Shipping fee</span><span>Free</span></div>
                <div className={styles.summaryRow}><span>Platform fee</span><span>₹{platformFee}</span></div>
                <div className={styles.totalRow}><strong>Total</strong><strong>₹{total}</strong></div>
              </div>

              {step === 2 && selectedAddressIdx !== null && paymentMethod && (
                <button className={styles.placeBtn} onClick={handlePayment}>
                  Proceed to Payment →
                </button>
              )}

              <p className={styles.secureText}>
                Your credit card details are securely encrypted and passed directly to our payment gateway.
              </p>
            </div>
          </aside>
        </div>
      </div>

      {showLogin && (
        <Login
          onClose={() => setShowLogin(false)}
          onContinue={() => setShowLogin(false)}
          showOffer={true}
        />
      )}
    </>
  );
}
