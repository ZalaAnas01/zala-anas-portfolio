"use client";

import dynamic from "next/dynamic";

const World = dynamic(() => import("./ui/globe").then((m) => m.World), {
  ssr: false,
});

const PALANPUR_COORDS = { lat: 24.1724, lng: 72.4381 };

const COLORS = ["#06b6d4", "#3b82f6", "#a855f7"];

const SAMPLE_ARCS = [
  {
    order: 1,
    startLat: PALANPUR_COORDS.lat,
    startLng: PALANPUR_COORDS.lng,
    endLat: 28.6139,
    endLng: 77.209,
    arcAlt: 0.12,
    color: COLORS[0],
  },
  {
    order: 1,
    startLat: PALANPUR_COORDS.lat,
    startLng: PALANPUR_COORDS.lng,
    endLat: 19.076,
    endLng: 72.8777,
    arcAlt: 0.14,
    color: COLORS[1],
  },
  {
    order: 1,
    startLat: PALANPUR_COORDS.lat,
    startLng: PALANPUR_COORDS.lng,
    endLat: 12.9716,
    endLng: 77.5946,
    arcAlt: 0.18,
    color: COLORS[2],
  },
  {
    order: 2,
    startLat: PALANPUR_COORDS.lat,
    startLng: PALANPUR_COORDS.lng,
    endLat: 25.2048,
    endLng: 55.2708,
    arcAlt: 0.2,
    color: COLORS[0],
  },
  {
    order: 2,
    startLat: PALANPUR_COORDS.lat,
    startLng: PALANPUR_COORDS.lng,
    endLat: 1.3521,
    endLng: 103.8198,
    arcAlt: 0.3,
    color: COLORS[1],
  },
  {
    order: 2,
    startLat: PALANPUR_COORDS.lat,
    startLng: PALANPUR_COORDS.lng,
    endLat: 51.5072,
    endLng: -0.1276,
    arcAlt: 0.35,
    color: COLORS[2],
  },
  {
    order: 3,
    startLat: PALANPUR_COORDS.lat,
    startLng: PALANPUR_COORDS.lng,
    endLat: 35.6762,
    endLng: 139.6503,
    arcAlt: 0.35,
    color: COLORS[0],
  },
  {
    order: 3,
    startLat: PALANPUR_COORDS.lat,
    startLng: PALANPUR_COORDS.lng,
    endLat: 52.52,
    endLng: 13.405,
    arcAlt: 0.32,
    color: COLORS[1],
  },
  {
    order: 3,
    startLat: 51.5072,
    startLng: -0.1276,
    endLat: 40.7128,
    endLng: -74.006,
    arcAlt: 0.35,
    color: COLORS[2],
  },
  {
    order: 4,
    startLat: PALANPUR_COORDS.lat,
    startLng: PALANPUR_COORDS.lng,
    endLat: 37.7749,
    endLng: -122.4194,
    arcAlt: 0.55,
    color: COLORS[0],
  },
  {
    order: 4,
    startLat: 1.3521,
    startLng: 103.8198,
    endLat: -33.8688,
    endLng: 151.2093,
    arcAlt: 0.25,
    color: COLORS[1],
  },
  {
    order: 4,
    startLat: PALANPUR_COORDS.lat,
    startLng: PALANPUR_COORDS.lng,
    endLat: 48.8566,
    endLng: 2.3522,
    arcAlt: 0.32,
    color: COLORS[2],
  },
];

const GLOBE_CONFIG = {
  pointSize: 4,
  globeColor: "#062056",
  showAtmosphere: true,
  atmosphereColor: "#FFFFFF",
  atmosphereAltitude: 0.1,
  emissive: "#062056",
  emissiveIntensity: 0.1,
  shininess: 0.9,
  polygonColor: "rgba(255,255,255,0.7)",
  ambientLight: "#38bdf8",
  directionalLeftLight: "#ffffff",
  directionalTopLight: "#ffffff",
  pointLight: "#ffffff",
  arcTime: 1000,
  arcLength: 0.9,
  rings: 1,
  maxRings: 3,
  initialPosition: PALANPUR_COORDS,
  autoRotate: true,
  autoRotateSpeed: 0.5,
};

export const GridGlobe = () => {
  return (
    <div className="pointer-events-auto absolute inset-x-0 -bottom-24 top-16 flex items-center justify-center overflow-hidden">
      <div className="relative mx-auto h-72 w-full max-w-md overflow-hidden sm:h-80">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-20 w-full select-none bg-gradient-to-b from-transparent to-[#060920]" />
        <div className="absolute inset-0 z-10 h-full w-full">
          <World data={SAMPLE_ARCS} globeConfig={GLOBE_CONFIG} />
        </div>
      </div>
    </div>
  );
};
