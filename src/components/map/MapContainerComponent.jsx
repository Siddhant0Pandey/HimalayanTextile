import React, { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import MarkerComponent from "./MarkerComponent";

const MapContainerComponent = ({ countries, onMarkerClick }) => {
  const [shouldAnimateMarkers, setShouldAnimateMarkers] = useState(false);
  const mapRef = useRef(null);

  const fitMarkersInView = (mapInstance) => {
    if (!countries || countries.length === 0) return;

    const coordinates = countries
      .filter(
        (country) =>
          (country.lat || country.latitude) &&
          (country.lng || country.longitude || country.lon)
      )
      .map((country) => [
        country.lat || country.latitude,
        country.lng || country.longitude || country.lon,
      ]);

    if (coordinates.length === 0) return;

    const L = window.L;
    if (!L) return;

    const bounds = new L.LatLngBounds();
    coordinates.forEach((coord) => bounds.extend(coord));

    mapInstance.fitBounds(bounds, {
      padding: [40, 40],
      maxZoom: 5,
    });
  };

  useEffect(() => {
    const timer = setTimeout(() => setShouldAnimateMarkers(true), 250);
    const fitTimer = setTimeout(() => {
      if (mapRef.current) fitMarkersInView(mapRef.current);
    }, 450);

    return () => {
      clearTimeout(timer);
      clearTimeout(fitTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countries]);

  return (
    <div className="w-full h-[55dvh] md:h-[68dvh] min-h-[340px] relative">
      <MapContainer
        ref={mapRef}
        center={[20, 10]}
        zoom={2}
        scrollWheelZoom={false}
        doubleClickZoom={true}
        touchZoom={true}
        dragging={true}
        keyboard={true}
        zoomControl={true}
        style={{ width: "100%", height: "100%" }}
        whenReady={(map) => {
          mapRef.current = map.target;
          setTimeout(() => {
            map.target.invalidateSize();
            fitMarkersInView(map.target);
          }, 120);
        }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {countries?.map((country, index) => (
          <MarkerComponent
            key={`marker-${index}-${country.name || index}`}
            country={country}
            onClick={onMarkerClick}
            index={index}
            shouldAnimate={shouldAnimateMarkers}
          />
        ))}
      </MapContainer>
    </div>
  );
};

export default MapContainerComponent;
