import OrderedItem from "./OrderedItem";

function OrderedList({ orders }) {
  return (
    <ul className="flex flex-col gap-4">
      {orders.map((item) => (
        <OrderedItem key={item.id} item={item} />
      ))}
    </ul>
  );
}

export default OrderedList;
