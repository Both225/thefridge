import { getProduct } from "@/app/_services/productService";
import FloatingAddToCart from "./FloatingAddToCart";

async function AddButton({ params }) {
  const { id } = await params;

  const product = await getProduct(id);

  return <FloatingAddToCart product={product} />;
}

export default AddButton;
