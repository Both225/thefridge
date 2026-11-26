import { getProduct } from "@/app/_services/productService";
import FloatingAddToCart from "./FloatingAddToCart";
import { connection } from "next/server";

async function AddButton({ params }) {
  await connection();

  const { id } = await params;

  const product = await getProduct(id);

  return <FloatingAddToCart product={product} />;
}

export default AddButton;
