"use client";

import dynamic from "next/dynamic";

const World = dynamic(() => import("./ui/globe").then((m) => m.World), {
  ssr: false,
});

const GLOBE_CONFIG = {
  pointSize: 4,
  globeColor: "#062056",
  showAtmosphere: true,
  atmosphereColor: "#FFFFFF",
  atmosphereAltitude: 0.12,
  emissive: "#062056",
  emissiveIntensity: 0.15,
  shininess: 0.9,
  polygonColor: "rgba(255,255,255,0.7)",
  ambientLight: "#38bdf8",
  directionalLeftLight: "#ffffff",
  directionalTopLight: "#ffffff",
  pointLight: "#ffffff",
  arcTime: 1400,
  arcLength: 0.9,
  rings: 1,
  maxRings: 3,
  initialPosition: { lat: 24.1724, lng: 72.4346 }, // Palanpur, Gujarat, India
  autoRotate: true,
  autoRotateSpeed: 0.6,
};

const PALANPUR_ARCS = [
  {
    order: 1,
    startLat: 24.1724,
    startLng: 72.4346,
    endLat: 28.6139,
    endLng: 77.209,
    arcAlt: 0.18,
    color: "#38bdf8",
  },
  {
    order: 1,
    startLat: 24.1724,
    startLng: 72.4346,
    endLat: 19.076,
    endLng: 72.8777,
    arcAlt: 0.14,
    color: "#a78bfa",
  },
  {
    order: 2,
    startLat: 24.1724,
    startLng: 72.4346,
    endLat: 12.9716,
    endLng: 77.5946,
    arcAlt: 0.22,
    color: "#06b6d4",
  },
  {
    order: 2,
    startLat: 24.1724,
    startLng: 72.4346,
    endLat: 51.5072,
    endLng: -0.1276,
    arcAlt: 0.35,
    color: "#6366f1",
  },
  {
    order: 3,
    startLat: 24.1724,
    startLng: 72.4346,
    endLat: 1.3521,
    endLng: 103.8198,
    arcAlt: 0.3,
    color: "#38bdf8",
  },
  {
    order: 3,
    startLat: 24.1724,
    startLng: 72.4346,
    endLat: 37.7749,
    endLng: -122.4194,
    arcAlt: 0.55,
    color: "#a78bfa",
  },
  {
    order: 4,
    startLat: 24.1724,
    startLng: 72.4346,
    endLat: 35.6762,
    endLng: 139.6503,
    arcAlt: 0.36,
    color: "#3b82f6",
  },
  {
    order: 4,
    startLat: 24.1724,
    startLng: 72.4346,
    endLat: 25.2048,
    endLng: 55.2708,
    arcAlt: 0.2,
    color: "#06b6d4",
  },
  {
    order: 5,
    startLat: 28.6139,
    startLng: 77.209,
    endLat: 52.52,
    endLng: 13.405,
    arcAlt: 0.34,
    color: "#6366f1",
  },
  {
    order: 5,
    startLat: 1.3521,
    startLng: 103.8198,
    endLat: -33.8688,
    endLng: 151.2093,
    arcAlt: 0.28,
    color: "#38bdf8",
  },
];

export const GridGlobe = () => {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[-4.5rem] z-0 flex h-72 w-full items-center justify-center sm:bottom-[-4rem] md:bottom-[-3.5rem] md:h-80">
      <div className="relative h-full w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-16 bg-gradient-to-b from-[#04071d] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-[#04071d] to-transparent" />
        <div className="pointer-events-auto h-full w-full">
          <World data={PALANPUR_ARCS} globeConfig={GLOBE_CONFIG} />
        </div>
      </div>
    </div>
  );
};
