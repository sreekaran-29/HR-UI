import React, { useEffect, useRef } from "react";
import ReactDOM from "react-dom";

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

function FullScreenMap({ polyline, onClose }) {
  const mapRef = useRef(null);

  useEffect(() => {
    const path = decodePolyline(polyline);

    const map = new window.google.maps.Map(mapRef.current, {
      mapTypeControl: true,
      fullscreenControl: true,
    });

    const routePath = new window.google.maps.Polyline({
      path,
      geodesic: true,
      strokeColor: "#1c3d5c",
      strokeOpacity: 0.9,
      strokeWeight: 6,
    });

    routePath.setMap(map);

    const bounds = new window.google.maps.LatLngBounds();
    path.forEach(p => bounds.extend(p));
    map.fitBounds(bounds);
  }, [polyline]);

  return ReactDOM.createPortal(
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 999999, // 🔥 higher than anything
        background: "#fff"
      }}
    >
      <button
        onClick={onClose}
        className="btn btn-dark"
        style={{
          position: "absolute",
          top: 16,
          right: 16,
          zIndex: 1000000
        }}
      >
        ✕ Close
      </button>

      <div
        ref={mapRef}
        style={{ width: "100%", height: "100%" }}
      />
    </div>,
    document.body // 🔥 THIS IS THE KEY
  );
}

export default FullScreenMap;
