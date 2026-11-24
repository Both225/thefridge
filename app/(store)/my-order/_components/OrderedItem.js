import Link from "next/link";
import { ChevronRight } from "lucide-react";

function OrderedItem({ item }) {
  const orderedId = 1;

  return (
    <Link
      href={`/my-order/${orderedId}`}
      className="p-6 bg-surface shadow-raised rounded-lg flex justify-between items-center"
    >
      <div>
        <p className="text-[1.8rem] text-strong font-medium">
          Ordered ID:{" "}
          <span className="text-weak text-[1.6rem]">{orderedId}</span>
        </p>
        <p className="text-weak">4:35PM</p>
      </div>
      <ChevronRight />
    </Link>
  );
}

export default OrderedItem;
