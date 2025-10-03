import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    // Simulate payment success
    const { orderId } = req.body;

    console.log("Webhook received for order:", orderId);

    res.status(200).json({
      success: true,
      status: "PAID",
      orderId,
    });
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
