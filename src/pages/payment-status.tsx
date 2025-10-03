// pages/payment-status.tsx
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function PaymentStatus() {
  const router = useRouter();
  const { orderId } = router.query;   // ✅ Now we have orderId
  const [status, setStatus] = useState("PENDING");

  useEffect(() => {
    if (!orderId) return;

    const interval = setInterval(async () => {
      try {
        // In real app → call backend: /api/check-payment?orderId=xxxx
        const orderData = localStorage.getItem("orderData");
        const parsed = orderData ? JSON.parse(orderData) : null;

        if (parsed && parsed.id === orderId) {
          // Simulate payment success after 5 seconds
          setTimeout(() => {
            clearInterval(interval);
            router.push("/order-success");
          }, 5000);
        }
      } catch (err) {
        console.error(err);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [orderId, router]);

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>Hold On!</h1>
      <p>We are verifying your payment status for order <b>{orderId}</b>.</p>
      <p>Do not close this screen until payment completes.</p>
      <div style={{ marginTop: "20px" }}>
        <div className="loader"></div>
      </div>
    </div>
  );
}
