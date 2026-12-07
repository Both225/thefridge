import { Suspense } from "react";
import CategoryGrid from "../_components/product/CategoryGrid";
import ProductSection from "../_components/product/ProductSection";

import Hero from "../_components/ui/Hero";
import Title from "../_components/ui/Title";
import Loading from "../loading";

import CollapseContainer from "../_components/ui/CollapseContainer";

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
