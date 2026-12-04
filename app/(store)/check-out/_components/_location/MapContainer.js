import MapWrapper from "./MapWrapper";

function MapContainer({ position, setPosition }) {
  return (
    <div className="space-y-4">
      <p className="">Provide your location address</p>
      <MapWrapper position={position} setPosition={setPosition} />
    </div>
  );
}

export default MapContainer;
