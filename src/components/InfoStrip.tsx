import { useState } from "react";
import Link from "next/link";
import { Truck, CreditCard, RefreshCcw, Palette } from "lucide-react";
import styles from "@/styles/InfoStrip.module.css";

const InfoStrip = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const features = [
    {
      icon: <Truck strokeWidth={1.5} className="w-12 h-12 text-orange-500" />,
      title: "Free Shipping",
      desc: "Capped at $39 per order",
      extra:
        "We provide free shipping for orders above $39. Standard delivery time is 3–5 business days.",
      link: "/shipping-policy",
    },
    {
      icon: (
        <CreditCard strokeWidth={1.5} className="w-12 h-12 text-orange-500" />
      ),
      title: "Secure Payments",
      desc: "Up to 12 months installments",
      extra:
        "All transactions are encrypted and secure. You can pay in installments up to 12 months.",
      link: "/payment-options",
    },
    {
      icon: (
        <RefreshCcw strokeWidth={1.5} className="w-12 h-12 text-orange-500" />
      ),
      title: "14-Day Returns",
      desc: "Shop with confidence",
      extra:
        "You can return items within 14 days of delivery. Please keep them in original condition.",
      link: "/returns-policy",
    },
    {
      icon: <Palette strokeWidth={1.5} className="w-12 h-12 text-orange-500" />,
      title: "Free Fabric Swatches",
      desc: "Delivered to your door",
      extra:
        "Get free fabric swatches delivered to your home to check color and quality before buying.",
      link: "/fabric-swatches",
    },
  ];

  return (
    <div>
      {/* Cards Grid */}
      <div className={styles.infoStrip}>
        {features.map((feature, index) => (
          <Link href={feature.link} key={index}>
            <div
              className={`${styles.infoCard} cursor-pointer transition-transform transform hover:scale-105 hover:shadow-lg`}
              onClick={(e) => {
                e.preventDefault(); // stops redirect
                setActiveIndex(index); // opens modal
              }}
            >
              {feature.icon}
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-500">{feature.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Modal Popup */}
      {activeIndex !== null && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 animate-fadeIn">
          <div className="bg-white rounded-lg p-6 max-w-md shadow-lg relative">
            <h2 className="text-xl font-bold mb-4 text-gray-800">
              {features[activeIndex].title}
            </h2>
            <p className="text-gray-600">{features[activeIndex].extra}</p>
            <div className="flex justify-between mt-6">
              <button
                onClick={() => setActiveIndex(null)}
                className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400 transition"
              >
                Close
              </button>
              <Link href={features[activeIndex].link}>
                <button className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition">
                  Learn More
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InfoStrip;
