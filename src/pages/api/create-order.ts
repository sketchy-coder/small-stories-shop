// src/pages/api/create-order.ts
import type { NextApiRequest, NextApiResponse } from "next";
import Razorpay from "razorpay";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID as string,
      key_secret: process.env.RAZORPAY_KEY_SECRET as string,
    });

    const amount = Math.max(100, Math.round(Number(req.body.amount) * 100));

    console.log("🔹 Creating Razorpay order with amount:", amount);

    const options = {
      amount,
      currency: "INR",
      payment_capture: 1 as 1,
    };

    const order = await razorpay.orders.create(options);

    console.log("✅ Razorpay order created:", order);


    res.status(200).json(order);
  } catch (error: any) {
    console.error("❌ Razorpay order error:", error);
    res.status(500).json({ error: error.message });
  }
}
