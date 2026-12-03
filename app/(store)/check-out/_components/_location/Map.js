"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer } from "react-leaflet";

import L from "leaflet";
import { getAddress } from "@/app/_services/map/mapService";

import LocationMarker from "./LocationMarker";

// Fix default marker icons in Next.js
const markerIcon = L.icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function Map() {
  const [position, setPosition] = useState("");
  const [address, setAddress] = useState("");

  const defaultPosition = [11.5564, 104.9282];

  useEffect(() => {
    async function fetchAddress() {
      const addressName = await getAddress(position.lat, position.lng);

      setAddress(addressName);
    }

    if (position) {
      fetchAddress();
    }
  }, [position.lat, position.lng, position]);

  return (
    <div>
      <MapContainer
        center={defaultPosition}
        zoom={14}
        style={{ height: "40rem", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker position={position} setPosition={setPosition} />
      </MapContainer>
      {position && (
        <div>
          <p>{address}</p>
        </div>
      )}
    </div>
  );
}

export default Map;
