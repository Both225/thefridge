import Image from "next/image";

import DeleteButton from "./DeleteButton";
import SumProductPrice from "./SumProductPrice";
import QuantityButton from "./QuantityButton";
import Badge from "@/app/_components/ui/Badge";

function CartItem({ product }) {
  const {
    id,
    image,
    name,
    price_after_discount,
    category,
    stock_quantity,
    discount,
  } = product;

  const productUnit =
    ((category === "dairy" || category === "canned") && "per unit") ||
    "per kilo";

  return (
    <li className="px-2 py-6 relative border-b-2 border-b-stroke-weak flex justify-between items-center bg-surface rounded-lg p-4">
      <div className="flex gap-6">
        <div className="relative w-40 h-40 rounded-md">
          <Image
            src={image}
            alt="Test"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            preload
          />
        </div>
        <div className="space-y-2">
          <p className="font-medium flex-1 whitespace-nowrap">{name}</p>
          <div className="flex gap-2">
            {discount && (
              <Badge
                text={"discount"}
                bgColour={"#d0eddb"}
                textColour={"#145a3acc"}
              />
            )}
          </div>
          <p className="text-[1.4rem] text-weak font-medium">
            ${price_after_discount} {productUnit}
          </p>
          <SumProductPrice id={id} />
        </div>
      </div>
      <div className="self-end">
        <QuantityButton id={id} />
      </div>
      <div className="absolute top-0 right-2">
        <DeleteButton product={product} />
      </div>
    </li>
  );
}

export default CartItem;
