import Badge from "@/app/_components/ui/Badge";

function StockStatus({ quantity }) {
  return (
    <div>
      {quantity > 0 ? (
        <Badge
          text={"in stock"}
          bgColour={"#d0eddb"}
          textColour={"#145a3acc"}
        />
      ) : (
        <Badge
          text={"out of stock"}
          bgColour={"#f8d7da"}
          textColour={"#842029"}
        />
      )}
    </div>
  );
}

export default StockStatus;
