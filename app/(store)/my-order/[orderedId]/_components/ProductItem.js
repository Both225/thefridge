import Image from "next/image";

function ProductItem({ item }) {
  const { quantity, product_id, total_price } = item;

  const { name, image } = product_id;

  return (
    <li className="bg-surface p-2 rounded-lg shadow-raised flex gap-4 items-center">
      <div className="relative w-25 h-25 rounded-md">
        <Image
          src={image}
          alt=""
          className="object-cover"
          preload
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className="">
        <p className="font-medium">{name}</p>
        <p className="text-weak text-[1.4rem]">Quantity: {quantity}</p>
        <p className="font-medium text-primary">${total_price}</p>
      </div>
    </li>
  );
}

export default ProductItem;
