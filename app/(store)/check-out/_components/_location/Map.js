import { MapContainer, TileLayer } from "react-leaflet";

import LocationMarker from "./LocationMarker";

function Map({ position, setPosition }) {
  const defaultPosition = [11.5564, 104.9282];

  return (
    <div>
      <MapContainer
        center={defaultPosition}
        zoom={14}
        style={{ height: "30rem", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker position={position} setPosition={setPosition} />
      </MapContainer>
    </div>
  );
}

export default Map;
