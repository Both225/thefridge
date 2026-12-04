import SummaryContainer from "./SummaryContainer";

function OrderSummary({ items, summaryPrice }) {
  return (
    <div className="space-y-4">
      <SummaryContainer items={items} price={summaryPrice} />
    </div>
  );
}

export default OrderSummary;
