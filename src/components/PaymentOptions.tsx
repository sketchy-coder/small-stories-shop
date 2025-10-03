import Image from "next/image";
import styles from "@/styles/Checkout.module.css";

type PaymentMethod = {
  id: string;
  label: string;
  desc: string;
};

type PaymentOptionsProps = {
  value: string | null;
  onChange: (method: string) => void;
  upiOption: string | null;
  onUpiChange: (upi: string) => void;
};

export default function PaymentOptions({
  value,
  onChange,
  upiOption,
  onUpiChange,
}: PaymentOptionsProps) {
  const methods: PaymentMethod[] = [
    { id: "upi", label: "UPI", desc: "Pay with UPI app or ID" },
    { id: "card", label: "Credit/ debit card", desc: "Use your Credit or Debit card." },
    { id: "netbanking", label: "Net Banking", desc: "Pay by your preferred bank." },
    { id: "wallet", label: "Wallets", desc: "Pay with your preferred wallet." },
    { id: "emi", label: "EMI", desc: "Available on orders above ₹3000" },
    { id: "cod", label: "Cash On Delivery", desc: "Only available for orders less than ₹70" },
  ];

  const upiApps = [
    { id: "gpay", label: "Google Pay", icon: "/images/gpay.png" },
    { id: "phonepe", label: "PhonePe", icon: "/images/phonepe.png" },
    { id: "cred", label: "CRED", icon: "/images/cred.png" },
    { id: "paytm", label: "Paytm", icon: "/images/paytm.png" },
    { id: "bhim", label: "Bhim", icon: "/images/bhim.png" },
    { id: "whatsapp", label: "WhatsApp", icon: "/images/whatsapp.png" },
    { id: "other", label: "Other UPI apps", icon: "/images/upi.png" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 border rounded-lg overflow-hidden">
      {/* LEFT SIDE: Payment Methods */}
     <div className={styles.paymentMethods}>
  {methods.map((m) => (
    <label
      key={m.id}
      className={`${styles.paymentMethod} ${value === m.id ? styles.active : ""}`}
    >
      <input
        type="radio"
        name="payment"
        value={m.id}
        checked={value === m.id}
        onChange={() => onChange(m.id)}
      />
      <div>
        <div>{m.label}</div>
        <div className={styles.paymentDesc}>{m.desc}</div>
      </div>
    </label>
  ))}
</div>


      {/* RIGHT SIDE: Dynamic Content */}
      <div className="p-4">
        {value === "upi" && (
          <>
            <h3 className="font-medium mb-3">Select the UPI app</h3>
  <div className={styles.upiApps}>
  {upiApps.map((app) => (
    <label
      key={app.id}
      className={`${styles.upiApp} ${upiOption === app.id ? styles.active : ""}`}
    >
      <input
        type="radio"
        name="upiApp"
        value={app.id}
        checked={upiOption === app.id}
        onChange={() => onUpiChange(app.id)}
      />
      <Image src={app.icon} alt={app.label} width={28} height={28} />
      <span className={styles.upiLabel}>{app.label}</span>
    </label>
  ))}
</div>


          </>
        )}

        {value === "card" && <p className="text-gray-600 text-sm">Card payment form will appear here.</p>}
        {value === "netbanking" && <p className="text-gray-600 text-sm">Select your bank to proceed.</p>}
        {value === "wallet" && <p className="text-gray-600 text-sm">Wallet options will be listed here.</p>}
        {value === "emi" && <p className="text-gray-600 text-sm">EMI plans available above ₹3000.</p>}
        {value === "cod" && <p className="text-gray-600 text-sm">Cash on Delivery available below ₹70.</p>}
      </div>

      {/* Footer */}
      <div className="col-span-2 p-4 text-blue-600 cursor-pointer text-sm hover:underline">
        + Have a Gift Card?
      </div>
    </div>
  );
}
