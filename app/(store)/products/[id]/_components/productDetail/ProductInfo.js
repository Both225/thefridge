import { getProduct } from "@/app/_services/productService";

import Image from "next/image";
import Badge from "@/app/_components/ui/Badge";
import BackButton from "./BackButton";

import Star from "./Star";

async function ProductInfo({ params }) {
  const { id } = await params;

  const product = await getProduct(id);

  const { image, stock_quantity, name, description } = product;

  return (
    <div className="relative space-y-2 sm:flex sm:gap-12 bg-surface rounded-lg shadow-raised py-6 px-6">
      <div className="relative h-100 sm:h-120 w-full sm:w-[60rem]">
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
        {stock_quantity > 0 ? (
          <Badge
            text={"in stock"}
            bgColour={"#d0eddb"}
            textColour={"#145a3acc"}
          />
        ) : (
          <Badge
            text={"out of stock"}
            bgColour={"#f8d7da"}
            textColour={"#842029"}
          />
        )}
        <div className="sm:flex-1">
          <p className="text-[1.8rem] sm:text-[2rem] font-medium">{name}</p>
          <p className="text-[1.4rem] sm:text-[1.6rem] font-normal text-weak">
            {description}
          </p>
        </div>
        <Star />
      </header>
      <BackButton />
    </div>
  );
}

export default ProductInfo;
