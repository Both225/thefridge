import Image from "next/image";

import canned from "../../../../../public/products/canned-tuna.jpg";

function ProductItem() {
  return (
    <li className="bg-surface p-2 rounded-lg shadow-raised flex gap-4 items-center">
      <div className="relative w-25 h-25 rounded-md">
        <Image
          src={canned}
          alt=""
          className="object-cover"
          preload
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className="">
        <p className="font-medium">Canned tuna</p>
        <p className="text-weak text-[1.4rem]">Quantity: 2</p>
        <p className="font-medium text-primary">$24.00</p>
      </div>
    </li>
  );
}

export default ProductItem;
