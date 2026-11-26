import { connection } from "next/server";

import Image from "next/image";
import Badge from "@/app/_components/ui/Badge";
import BackButton from "./BackButton";
import { getProduct } from "@/app/_services/productService";

async function ProductInfo({ params }) {
  await connection();
  const { id } = await params;

  const product = await getProduct(id);

  const { image, stock_quantity, name } = product;

  return (
    <div className="relative">
      <div className="relative h-100 w-full">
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
        <Badge
          text={stock_quantity > 0 ? "In stock" : "Out of stock"}
          bgColour={"#d0eddb"}
        />
        <p className="text-[1.8rem] font-medium">{name}</p>
      </header>
      <BackButton />
    </div>
  );
}

export default ProductInfo;
