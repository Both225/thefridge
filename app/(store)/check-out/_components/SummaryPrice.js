import Title from "@/app/_components/ui/Title";

function SummaryPrice({ price }) {
  const { subPrice, discount, delivery, total_price } = price;

  return (
    <div className="bg-surface p-4 rounded-lg shadow-raised">
      <Title text={"Price"} />
      <div className="w-full grid grid-cols-2 rounded-lg gap-2 mb-4">
        <p>Price</p>
        <p className="justify-self-end">${subPrice}</p>
        <p>Discount</p>
        <p className="justify-self-end text-red-500">-${discount.toFixed(2)}</p>
        <p>Delivery</p>
        <p className="justify-self-end">${delivery}.00</p>
        <p>Total</p>
        <p className="justify-self-end text-primary font-medium">
          ${total_price.toFixed(2)}
        </p>
      </div>
    </div>
  );
}

export default SummaryPrice;
