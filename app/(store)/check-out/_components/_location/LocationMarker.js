import { Marker, useMapEvents } from "react-leaflet";

function LocationMarker({ position, setPosition }) {
  useMapEvents({
    click(event) {
      setPosition(event.latlng);
    },
  });

  return position ? (
    <Marker
      position={position}
      icon={markerIcon}
      draggable={true}
      eventHandlers={{
        dragend(event) {
          setPosition(event.target.getLatLng());
        },
      }}
    />
  ) : null;
}

export default LocationMarker;
