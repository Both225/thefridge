function OrderedSummary() {
  return (
    <div>
      <p className="font-medium mb-4">Ordered summary</p>
      <div className="w-full grid grid-cols-2 bg-surface p-4 rounded-lg shadow-raised gap-2 mb-4">
        <p>Price</p>
        <p className="justify-self-end">$24.00</p>
        <p>Discount</p>
        <p className="justify-self-end text-red-500">-$4.00</p>
        <p>Delivery</p>
        <p className="justify-self-end">$1.00</p>
        <p>Total</p>
        <p className="justify-self-end text-primary font-medium">$20.00</p>
      </div>
    </div>
  );
}

export default OrderedSummary;
