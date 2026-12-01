import Collapse from "@/app/_components/ui/Collapse";

function CollapseContainer() {
  return (
    <div>
      <Collapse title={"Product detail"}>
        <p>
          Our fresh products are carefully selected from trusted local farms to
          ensure the highest quality. Each item is packed with essential
          nutrients and delivers a rich, natural flavor perfect for everyday
          meals. Sourced sustainably and handled with care from farm to table.
        </p>
      </Collapse>
      <Collapse title={"Delivery"}>
        <ul className="list-disc space-y-1 pl-5">
          <li>Free delivery on orders over $50.</li>
          <li>Standard delivery within 1-2 business days.</li>
          <li>Same-day delivery available for orders placed before 12:00 PM.</li>
          <li>Deliveries are made Monday through Saturday, 8:00 AM - 8:00 PM.</li>
        </ul>
      </Collapse>
      <Collapse title={"How to store"}>
        <p>
          Keep refrigerated at 2-4°C for optimal freshness. Store in an airtight
          container away from direct sunlight and strong odors. Consume within
          the recommended period for the best taste and texture. Wash thoroughly
          before use.
        </p>
      </Collapse>
    </div>
  );
}

export default CollapseContainer;
