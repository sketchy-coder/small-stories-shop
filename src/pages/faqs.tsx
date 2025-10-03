import { useState } from "react";
import styles from "@/styles/Faqs.module.css";

type FAQ = {
  category: string;
  questions: { q: string; a: string }[];
};

const faqs: FAQ[] = [
  {
    category: "Orders & Payments",
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit/debit cards, UPI, net banking, PayPal, and Cash on Delivery (COD) for select regions.",
      },
      {
        q: "Can I modify or cancel my order after placing it?",
        a: "Orders can be modified or cancelled within 24 hours before they are shipped. Please email us at support@smallstories.com.",
      },
      {
        q: "Do you offer gift wrapping or personalized messages?",
        a: "Yes! We provide eco-friendly gift wrapping and handwritten notes at checkout.",
      },
    ],
  },
  {
    category: "Shipping & Delivery",
    questions: [
      {
        q: "How long does delivery take?",
        a: "Standard shipping: 5–7 business days within India. Express shipping: 2–3 business days (extra charges apply). International shipping timelines vary.",
      },
      {
        q: "Do you offer international shipping?",
        a: "Yes, we ship worldwide. Charges are calculated at checkout.",
      },
      {
        q: "How do I track my order?",
        a: "Once shipped, you’ll receive a tracking link by email. You can also track from your account dashboard.",
      },
      {
        q: "Do you charge for shipping?",
        a: "Orders above $100 qualify for free shipping. For smaller orders, charges depend on location.",
      },
    ],
  },
  {
    category: "Products",
    questions: [
      {
        q: "Are all your products handmade?",
        a: "Yes, every piece is handcrafted by skilled artisans, making it unique and full of character.",
      },
      {
        q: "Do you accept custom or bulk orders?",
        a: "Absolutely! We love custom projects. Contact us with your requirements and we’ll be happy to assist.",
      },
      {
        q: "What materials do you use?",
        a: "We primarily use sustainably sourced wood, eco-friendly paints, and natural finishes.",
      },
      {
        q: "Will two products look exactly the same?",
        a: "No—each item is handmade, so natural variations in wood grain and finish make every piece unique.",
      },
      {
        q: "How should I care for wooden products?",
        a: "Avoid direct sunlight and moisture. Clean with a dry soft cloth; wipe coasters with a damp cloth if needed.",
      },
    ],
  },
  {
    category: "Returns & Refunds",
    questions: [
      {
        q: "What is your return policy?",
        a: "We accept returns within 7 days of delivery if unused and in original condition.",
      },
      {
        q: "What if I receive a damaged product?",
        a: "Please email us photos within 48 hours, and we’ll arrange a replacement or refund.",
      },
      {
        q: "How long does it take to process a refund?",
        a: "Refunds are processed within 5–7 business days after receiving the returned product.",
      },
    ],
  },
  {
    category: "Policies",
    questions: [
      {
        q: "Do you provide warranty?",
        a: "Yes, we provide a 6-month craftsmanship warranty covering manufacturing defects.",
      },
      {
        q: "Are your products sustainable?",
        a: "Yes, we use eco-friendly materials, sustainable sourcing, and minimal packaging.",
      },
      {
        q: "Where can I read your Terms & Conditions?",
        a: "You can view them on our Policies page for full details.",
      },
    ],
  },
  {
    category: "Customer Support",
    questions: [
      {
        q: "How can I contact you?",
        a: "Reach us at support@smallstories.com or through our Contact Us page.",
      },
      {
        q: "Do you offer wholesale partnerships?",
        a: "Yes, please contact us for wholesale or reseller collaborations.",
      },
      {
        q: "Do you have a physical store?",
        a: "Currently we operate online, but we showcase products in select exhibitions.",
      },
    ],
  },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Frequently Asked Questions (FAQs)</h1>
      <p className={styles.subtitle}>
        Here you’ll find answers to the most common questions about Small Stories,
        our products, and our services.
      </p>

      {faqs.map((section, i) => (
        <div key={i} className={styles.section}>
          <h2 className={styles.category}>{section.category}</h2>
          {section.questions.map((faq, j) => {
            const index = i * 10 + j;
            return (
              <div
                key={j}
                className={`${styles.faqItem} ${
                  openIndex === index ? styles.active : ""
                }`}
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              >
                <div className={styles.question}>{faq.q}</div>
                {openIndex === index && (
                  <div className={styles.answer}>{faq.a}</div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
