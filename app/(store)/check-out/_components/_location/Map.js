"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";

const defaultPosition = [11.5564, 104.9282];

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

function Map({ position, setPosition }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    if (container._leaflet_id) {
      container._leaflet_id = null;
    }

    const map = L.map(container).setView(defaultPosition, 14);
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    const handleClick = (event) => {
      setPosition(event.latlng);
    };

    map.on("click", handleClick);

    return () => {
      map.off("click", handleClick);
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [setPosition]);

  useEffect(() => {
    const map = mapRef.current;

    if (!map) return;

    if (!position) {
      if (markerRef.current) {
        markerRef.current.remove();
        markerRef.current = null;
      }
      return;
    }

    if (!markerRef.current) {
      const marker = L.marker(position, {
        icon: markerIcon,
        draggable: true,
      }).addTo(map);

      marker.on("dragend", () => {
        setPosition(marker.getLatLng());
      });

      markerRef.current = marker;
    } else {
      markerRef.current.setLatLng(position);
    }
  }, [position, setPosition]);

  return (
    <div ref={containerRef} style={{ height: "30rem", width: "100%" }} />
  );
}

export default Map;
