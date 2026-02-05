"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";
import FadeUp from "@/components/FadeUp";

// 🔹 Dynamic imports
const MapContainer = dynamic(
  () => import("react-leaflet").then((m) => m.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((m) => m.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import("react-leaflet").then((m) => m.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import("react-leaflet").then((m) => m.Popup),
  { ssr: false }
);

export default function CoveragePage() {
  const position = [23.8103, 90.4125]; // your office location

  // ✅ Leaflet icon fix (CLIENT SIDE ONLY)
  useEffect(() => {
    import("leaflet").then((L) => {
      delete L.Icon.Default.prototype._getIconUrl;

      L.Icon.Default.mergeOptions({
        iconRetinaUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });
    });
  }, []);

  return (
    <FadeUp>
    <div className="px-10 py-10 md:w-3/4 mx-auto">
      <h1 className="text-3xl font-semibold mb-6">
        Our Office Location
      </h1>

      <div className="h-[500px] rounded-xl overflow-hidden border">
        <MapContainer
          center={position}
          zoom={15}
          className="h-full w-full"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker position={position}>
            <Popup>
              <strong>Head Office</strong>
              <br />
              Gulshan, Dhaka
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
    </FadeUp>
  );
}
