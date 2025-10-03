// src/types/product.ts
export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  currency: string;
  images: { id: number; url: string }[];
};
