import { getProduct } from "@/app/_services/productService";
import { getReview } from "@/app/_services/product_review/reviewAction";
import { createClient } from "@/app/_lib/supabase/server";

import Image from "next/image";
import BackButton from "./BackButton";

import RatingSection from "./RatingSection";
import StockStatus from "./StockStatus";
import ProductName from "./ProductName";
import Description from "./Description";
import { calcAverageRating } from "@/app/_util/function";

async function ProductInfo({ params }) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { id } = await params;

  const product = await getProduct(id);

  const { reviews } = await getReview(id);

  const { image, stock_quantity, name, description } = product;

  const userId = user.id;

  const rates = reviews.map((review) => review.rating);

  const ratingAverage = calcAverageRating(rates);

  console.log(ratingAverage);

  return (
    <div className="relative space-y-2 sm:flex sm:gap-12 bg-surface rounded-lg shadow-raised py-6 px-6">
      <div className="relative h-100 sm:h-120 w-full :w-[60rem]">
        <Image
          src={image}
          alt="Fresh Beef"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          preload
        />
      </div>
      <header className="space-y-2">
        <StockStatus quantity={stock_quantity} />
        <div className="flex flex-col space-y-10">
          <div>
            <ProductName productName={name} />
            <RatingSection
              review={reviews}
              productId={id}
              userId={userId}
              ratingAverage={ratingAverage}
            />
          </div>
          <Description description={description} />
        </div>
      </header>
      <BackButton />
    </div>
  );
}

export default ProductInfo;
