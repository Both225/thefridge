import Title from "@/app/_components/ui/Title";

import ProductList from "./_components/ProductList";
import OrderedSummary from "./_components/OrderedSummary";

function OrderedDetailPage() {
  return (
    <>
      <Title text={"Ordered detail"} />
      <ProductList />
      <OrderedSummary />
    </>
  );
}

export default OrderedDetailPage;
