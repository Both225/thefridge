import Link from "next/link";
import { ChevronRight } from "lucide-react";

function OrderedItem({ item }) {
  const { id: orderedId, created_at } = item;

  const date = new Date(created_at);

  const time = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <Link
      href={`/my-order/${orderedId}`}
      className="p-6 bg-surface shadow-raised rounded-lg flex justify-between items-center"
    >
      <div>
        <p className=" text-strong font-medium">Ordered ID: {orderedId}</p>
        <p className="text-weak text-[1.4rem] font-medium">{time}</p>
      </div>
      <ChevronRight />
    </Link>
  );
}

export default OrderedItem;
