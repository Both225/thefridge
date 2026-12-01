import { Suspense } from "react";
import CategoryGrid from "../_components/product/CategoryGrid";
import ProductSection from "../_components/product/ProductSection";
import Collapse from "../_components/ui/Collapse";
import Hero from "../_components/ui/Hero";
import Title from "../_components/ui/Title";
import Loading from "../loading";
import { connection } from "next/server";

export default async function Home() {
  return (
    <>
      <Hero />
      <div className="space-y-8">
        <div className="space-y-4 mt-8">
          <Title text={"Featured categories"} />
          <CategoryGrid />
        </div>
        <Suspense fallback={<Loading />}>
          <ProductSection
            title={"Discount products"}
            productType={"discount"}
          />
          <ProductSection title={"New products"} productType={"new-arrival"} />
        </Suspense>
        <div>
          <Title text={"Why choose the fridge"} />
          <CollapseContainer />
        </div>
      </div>
    </>
  );
}

function CollapseContainer() {
  return (
    <div>
      <Collapse title={"Security"}>
        <p>Testing</p>
      </Collapse>
      <Collapse title={"Delivery"}>
        <p>Testing</p>
      </Collapse>
      <Collapse title={"Review"}>
        <p>Testing</p>
      </Collapse>
    </div>
  );
}
