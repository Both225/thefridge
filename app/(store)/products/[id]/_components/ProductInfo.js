import Image from "next/image";
import Badge from "@/app/_components/ui/Badge";
import BackButton from "./BackButton";
import { getProduct } from "@/app/_services/productService";

async function ProductInfo({ params }) {
  const { id } = await params;

  const product = await getProduct(id);

  const { image, stock_quantity, name } = product;

  return (
    <div className="relative space-y-2">
      <div className="relative h-100 sm:h-140 w-full">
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
        <p className="text-[1.8rem] font-medium">{name}</p>
      </header>
      <BackButton />
    </div>
  );
}

export default ProductInfo;
