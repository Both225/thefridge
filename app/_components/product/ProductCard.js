import Image from "next/image";
import Link from "next/link";
import SmallBtnAddToCart from "@/app/(store)/cart/_components/SmallBtnAddToCart";
import AddToWishlistButton from "./AddToWishlistButton";
import Badge from "../ui/Badge";

function ProductCard({ product }) {
  const {
    id,
    image,
    name,
    description,
    price,
    alt,
    discount,
    discount_percentage,
    price_after_discount,
    stock_quantity,
    category,
  } = product;

  const productUnit =
    ((category === "dairy" || category === "canned") && "/unit") || "/kg";

  return (
    <div className="w-full relative rounded-lg overflow-hidden bg-white shadow-raised">
      <Link href={`/products/${id}`}>
        <div className="relative aspect-square w-full h-60 lg:h-82">
          <Image
            src={image}
            alt={alt || name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            preload
          />
          {discount && (
            <p className="absolute top-2 left-2 px-4 py-1 bg-primary-light rounded-2xl font-semibold text-primary text-[1.2rem]">
              {discount_percentage}%
            </p>
          )}
        </div>
      </Link>
      <div className="p-3 flex flex-col gap-y-4">
        <Link href={`/products/${id}`}>
          <div>
            <p className="font-medium">{name}</p>
            <p className="text-weak text-[1.2rem] leading-tight">
              {description?.length > 35
                ? `${description.slice(0, 35)}...`
                : description}
            </p>
          </div>
        </Link>
        <div className="flex justify-between items-end">
          {discount ? (
            <div className="flex items-end gap-2">
              <p className="font-semibold text-primary leading-none">
                {price_after_discount}
                {productUnit}
              </p>
              <p className="line-through text-[1.2rem] text-weak leading-none">
                ${price}
              </p>
            </div>
          ) : (
            <p className="font-semibold text-primary ">
              {price}
              {productUnit}
            </p>
          )}
          {(stock_quantity > 0 && <SmallBtnAddToCart product={product} />) || (
            <Badge
              text={"out of stock"}
              bgColour={"#f8d7da"}
              textColour={"#842029"}
              fontSize="10px"
            />
          )}
        </div>
      </div>
      <div className="absolute right-2 top-2">
        <AddToWishlistButton item={product} />
      </div>
    </div>
  );
}

export default ProductCard;
