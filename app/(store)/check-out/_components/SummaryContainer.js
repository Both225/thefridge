"use client";

import Title from "@/app/_components/ui/Title";

import SummaryPrice from "./SummaryPrice";

function SummaryContainer({ items, price }) {
  return (
    <div>
      {items.length != 0 ? (
        <div className="space-y-6">
          <Title text={"Order summary"} />
          <SummaryPrice price={price} />
        </div>
      ) : (
        <div className="bg-surface rounded-lg p-4 text-center shadow-raised">
          <p>You don&apos;t have any ordered item</p>
        </div>
      )}
    </div>
  );
}

export default SummaryContainer;
