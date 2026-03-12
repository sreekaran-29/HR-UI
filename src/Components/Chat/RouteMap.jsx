import React, { useEffect, useRef, useState } from "react";
import FullScreenMap from "./FullScreenMap";
import { loadGoogleMaps } from "../../utils/loadGoogleMaps";

function decodePolyline(encoded) {
  let points = [];
  let index = 0, lat = 0, lng = 0;

  while (index < encoded.length) {
    let b, shift = 0, result = 0;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    lat += (result & 1) ? ~(result >> 1) : (result >> 1);

    shift = 0;
    result = 0;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    lng += (result & 1) ? ~(result >> 1) : (result >> 1);

    points.push({ lat: lat / 1e5, lng: lng / 1e5 });
  }
  return points;
}

function RouteMap({ polyline }) {
  const mapRef = useRef(null);
  const [showFullMap, setShowFullMap] = useState(false);

  useEffect(() => {
    if (!polyline || !mapRef.current) return;

    loadGoogleMaps(
      process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
      () => {
        const path = decodePolyline(polyline);

        const map = new window.google.maps.Map(mapRef.current, {
          zoom: 6,
          center: path[0],
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false
        });

        const routePath = new window.google.maps.Polyline({
          path,
          geodesic: true,
          strokeColor: "#1c3d5c",
          strokeOpacity: 0.9,
          strokeWeight: 4
        });

        routePath.setMap(map);

        const bounds = new window.google.maps.LatLngBounds();
        path.forEach(p => bounds.extend(p));
        map.fitBounds(bounds);
      }
    );
  }, [polyline]);

  return (
    <>
      {/* MINI MAP */}
      <div
        ref={mapRef}
        style={{
          width: "100%",
          height: "220px",
          borderRadius: "12px",
          marginTop: "10px",
          background: "#eaeaea"
        }}
      />

      <div className="d-flex justify-content-end mt-2">
        <button
          className="btn btn-outline-primary btn-sm"
          onClick={() => setShowFullMap(true)}
        >
          View Full Map
        </button>
      </div>

      {showFullMap && (
        <FullScreenMap
          polyline={polyline}
          onClose={() => setShowFullMap(false)}
        />
      )}
    </>
  );
}

export default RouteMap;
