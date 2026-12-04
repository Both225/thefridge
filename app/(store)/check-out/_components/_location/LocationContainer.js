"use client";

import { Suspense, useEffect, useState } from "react";

import MapContainer from "./MapContainer";
import GetAddressBtn from "./GetAddressBtn";
import { getAddress } from "@/app/_services/map/mapService";

function LocationContainer({ address, setAddress }) {
  const [position, setPosition] = useState(null);

  useEffect(() => {
    async function fetchAddress() {
      const addressName = await getAddress(position?.lat, position?.lng);

      setAddress(addressName);
    }

    if (position) {
      fetchAddress();
    }
  }, [position]);

  return (
    <div className="p-6 bg-surface shadow-raised rounded-lg gap-4 flex flex-col">
      <GetAddressBtn setPosition={setPosition} />
      <p className="text-center">OR</p>
      <Suspense>
        <MapContainer position={position} setPosition={setPosition} />
      </Suspense>
      <p>Your location</p>
      <p>{address}</p>
    </div>
  );
}

export default LocationContainer;
