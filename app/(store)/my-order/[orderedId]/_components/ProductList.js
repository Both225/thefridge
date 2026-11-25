import ProductItem from "./ProductItem";
import { getOrderItems } from "@/app/_services/orderItem/orderItemAction";

async function ProductList({ params }) {
  const { orderedId } = await params;

  const { order } = await getOrderItems(orderedId);

  console.log(order);

  return (
    <ul className="space-y-4">
      {order.map((item) => (
        <ProductItem key={item.id} item={item} />
      ))}
    </ul>
  );
}

export default ProductList;
