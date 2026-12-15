import Collapse from "@/app/_components/ui/Collapse";
import CommentContainer from "./comments/CommentContainer";

function CollapseContainer({ params }) {
  return (
    <div>
      <Collapse title={"Delivery"}>
        <ul className="list-disc space-y-1 pl-5">
          <li>Free delivery on orders over $50.</li>
          <li>Standard delivery within 1-2 business days.</li>
          <li>
            Same-day delivery available for orders placed before 12:00 PM.
          </li>
          <li>
            Deliveries are made Monday through Saturday, 8:00 AM - 8:00 PM.
          </li>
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
      <Collapse title={"Comment on product"}>
        <CommentContainer params={params} />
      </Collapse>
    </div>
  );
}

export default CollapseContainer;
