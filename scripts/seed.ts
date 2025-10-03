import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Clear old data
  await prisma.image.deleteMany();
  await prisma.product.deleteMany();

  // Create sample products
  await prisma.product.create({
    data: {
      title: "Handmade Wooden Bowl",
      description: "Crafted from rosewood with a polished finish.",
      price: 29.99,
      currency: "USD",
      images: {
  create: [
    { url: "https://via.placeholder.com/300x200?text=Wooden+Bowl+Front" },
    { url: "https://via.placeholder.com/300x200?text=Wooden+Bowl+Top" },
  ],
},
    },
  });

  await prisma.product.create({
    data: {
      title: "Canvas Tote Bag",
      description: "Eco-friendly bag with custom artwork.",
      price: 19.99,
      currency: "USD",
      images: {
        create: [
          { url: "https://via.placeholder.com/300x200?text=Tote+Bag+Front" },
          { url: "https://via.placeholder.com/300x200?text=Tote+Bag+Back" },
        ],
      },
    },
  });

  await prisma.product.create({
    data: {
      title: "Decorative Wall Art",
      description: "Acrylic painting on wooden board.",
      price: 59.99,
      currency: "USD",
      images: {
        create: [
          { url: "https://via.placeholder.com/300x200?text=Wall+Art+1" },
          { url: "https://via.placeholder.com/300x200?text=Wall+Art+2" },
          { url: "https://via.placeholder.com/300x200?text=Wall+Art+Closeup" },
        ],
      },
    },
  });

  console.log("✅ Database seeded with products + images!");
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });