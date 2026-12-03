import { Suspense } from "react";

import IconTextButton from "@/app/_components/ui/IconTextButton";

import Map from "./Map";

function LocationContainer() {
  return (
    <div className="p-6 bg-surface shadow-raised rounded-lg gap-4 flex flex-col">
      <IconTextButton text={"Use my current location"} iconName={"mapPin"} />
      <p className="text-center">OR</p>
      <MapContainer />
    </div>
  );
}

export default LocationContainer;

function MapContainer() {
  return (
    <div>
      <p className="">Provide your location address</p>
      <Suspense>
        <Map />
      </Suspense>
    </div>
  );
}
