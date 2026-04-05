import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

export default function LocationMap({ latitude, longitude, address, height = 240 }) {
  const hasCoords =
    typeof latitude === "number" &&
    Number.isFinite(latitude) &&
    typeof longitude === "number" &&
    Number.isFinite(longitude);

  if (!hasCoords) {
    return (
      <div
        className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-sm text-gray-500 dark:text-gray-300"
        style={{ height }}
      >
        Map unavailable (missing coordinates)
      </div>
    );
  }

  const center = [latitude, longitude];

  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
      <MapContainer center={center} zoom={13} style={{ height, width: "100%" }} scrollWheelZoom={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={center}>
          <Popup>{address || "Location"}</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

