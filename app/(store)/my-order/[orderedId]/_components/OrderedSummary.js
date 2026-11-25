import { getOrderItems } from "@/app/_services/orderItem/orderItemAction";
import { getOrder } from "@/app/_services/orders/ordersAction";

async function OrderedSummary({ params }) {
  const { orderedId } = await params;

  const { order } = await getOrder(orderedId);

  const { total_price } = order;

  const delivery = 1;

  const sumPrice = delivery + total_price;

  console.log(order);

  return (
    <div>
      <p className="font-medium mb-4">Ordered summary</p>
      <div className="w-full grid grid-cols-2 bg-surface p-4 rounded-lg shadow-raised gap-2 mb-4">
        <p>Price</p>
        <p className="justify-self-end">${total_price}</p>
        <p>Delivery</p>
        <p className="justify-self-end">$1.00</p>
        <p>Total</p>
        <p className="justify-self-end text-primary font-medium">${sumPrice}</p>
      </div>
    </div>
  );
}

export default OrderedSummary;
