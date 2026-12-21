import React, { useEffect, useRef, useState } from "react";
import { Marker, Popup, Polyline } from "react-leaflet";
import { useInView } from "react-intersection-observer";
import L from "leaflet";
import { gsap } from "gsap";

const NEPAL_COORDS = [28.3949, 84.124];

// One shared icon for all markers (was rebuilt on every render).
const markerIcon = L.divIcon({
  className: "flying-pin-marker",
  html: `
    <div style="filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3));">
      <img src="/assets/img/hempp.svg" alt="" style="height: 69px; width: 25px; scale:1.5" />
    </div>
  `,
  iconSize: [25, 41],
  iconAnchor: [12.5, 41],
  popupAnchor: [1, -34],
});

const ARC_STEPS = 64;
const START_PATH = [NEPAL_COORDS];

// Full Nepal → country arc, computed once instead of rebuilt every frame.
const buildArc = (targetLat, targetLng) => {
  const [startLat, startLng] = NEPAL_COORDS;
  const distance = Math.hypot(targetLat - startLat, targetLng - startLng);
  return Array.from({ length: ARC_STEPS + 1 }, (_, i) => {
    const t = i / ARC_STEPS;
    const eased = 1 - Math.pow(1 - t, 2);
    const arcLat = Math.sin(t * Math.PI) * distance * 0.03;
    return [
      startLat + (targetLat - startLat) * eased + arcLat,
      startLng + (targetLng - startLng) * eased,
    ];
  });
};

const MarkerComponent = ({
  country,
  onClick,
  index,
  shouldAnimate = false,
}) => {
  const markerRef = useRef(null);
  const polylineRef = useRef(null);
  const [showMarker, setShowMarker] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    if (!shouldAnimate || !inView) return;

    const arc = buildArc(country.lat, country.lng);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      polylineRef.current?.setLatLngs(arc);
      setShowMarker(true);
      return;
    }

    const distance = Math.hypot(
      country.lat - NEPAL_COORDS[0],
      country.lng - NEPAL_COORDS[1]
    );
    const duration = Math.max(1500, distance * 50);
    let frameId;
    let startTime;

    // Draw straight onto the Leaflet layer: no React re-render per frame.
    const animate = (now) => {
      startTime ??= now;
      const progress = Math.min((now - startTime) / duration, 1);
      polylineRef.current?.setLatLngs(
        arc.slice(0, Math.max(2, Math.ceil(progress * ARC_STEPS) + 1))
      );
      if (progress < 1) frameId = requestAnimationFrame(animate);
      else setShowMarker(true);
    };

    const timeoutId = setTimeout(() => {
      frameId = requestAnimationFrame(animate);
    }, index * 150);

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(frameId);
    };
  }, [inView, shouldAnimate, country.lat, country.lng, index]);

  useEffect(() => {
    const icon = markerRef.current?._icon;
    if (!showMarker || !icon) return;
    const tween = gsap.fromTo(
      icon.firstElementChild,
      { scale: 1.2 },
      { scale: 1, duration: 0.3, ease: "power2.out" }
    );
    return () => tween.kill();
  }, [showMarker]);

  return (
    <div ref={ref}>
      <Polyline
        ref={polylineRef}
        positions={START_PATH}
        pathOptions={{
          color: "#729a78",
          weight: 2,
          opacity: 0.8,
          dashArray: "6, 8",
        }}
      />
      {showMarker && (
        <Marker
          ref={markerRef}
          position={[country.lat, country.lng]}
          icon={markerIcon}
          eventHandlers={{
            click: () => onClick(country.name),
          }}
        >
          <Popup>{country.name}</Popup>
        </Marker>
      )}
    </div>
  );
};

export default MarkerComponent;
