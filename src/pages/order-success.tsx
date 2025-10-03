// pages/order-success.tsx
import { useEffect, useState } from "react";

export default function OrderSuccess() {
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem("orderData");
    if (data) setOrder(JSON.parse(data));
  }, []);

  if (!order) return <p>Loading order details...</p>;

  return (
    <div style={{ maxWidth: "700px", margin: "50px auto", textAlign: "center" }}>
      <h1>✅ Thank you! Your order has been received.</h1>
      <p>You will receive an email with your order details soon.</p>

      <div
        style={{
          marginTop: "30px",
          textAlign: "left",
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "10px",
        }}
      >
        <h3>Order ID: {order.id}</h3>
        <p>Total: ₹{order.total}</p>
        <h4>Items:</h4>
        <ul>
          {order.items.map((it: any, i: number) => (
            <li key={i}>
              {it.name} × {it.quantity} = ₹{it.price * it.quantity}
            </li>
          ))}
        </ul>
        <h4>Shipping Address:</h4>
        <p>
          {order.address.fullName}, {order.address.street},{" "}
          {order.address.city}, {order.address.state} - {order.address.pincode}
        </p>
      </div>
    </div>
  );
}
