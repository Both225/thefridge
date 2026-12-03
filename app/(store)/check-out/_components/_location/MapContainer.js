import MapWrapper from "./MapWrapper";

function MapContainer({ position, setPosition }) {
  return (
    <div>
      <p className="">Provide your location address</p>
      <MapWrapper position={position} setPosition={setPosition} />
    </div>
  );
}

export default MapContainer;
