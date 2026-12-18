import "leaflet/dist/leaflet.css";
import { CircleMarker, MapContainer, TileLayer, Tooltip } from "react-leaflet";
import { COUNTRY_COORDS, subsidiaries } from "@/lib/data";

const ALERT_COUNTRIES = ["Canada"];

function buildPoints() {
  const map = {};
  subsidiaries.forEach((unit) => {
    unit.countries.forEach((country, i) => {
      map[country] ??= { country, units: [], hq: false };
      map[country].units.push(unit.name);
      if (i === 0) map[country].hq = true;
    });
  });
  return Object.values(map);
}

export default function GlobalMapInner() {
  const points = buildPoints();
  return (
    <MapContainer
      center={[25, 10]}
      zoom={0}
      minZoom={0}
      zoomSnap={0.5}
      scrollWheelZoom={false}
      worldCopyJump
      style={{ height: 210, width: "100%", borderRadius: 8 }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap &copy; CARTO"
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />
      {points.map((p) => {
        const alert = ALERT_COUNTRIES.includes(p.country);
        const color = alert ? "#dc2626" : p.hq ? "#0f2a4a" : "#c9a227";
        return (
          <CircleMarker
            key={p.country}
            center={COUNTRY_COORDS[p.country]}
            radius={alert ? 7 : 5}
            pathOptions={{ color: "#fff", weight: 1.5, fillColor: color, fillOpacity: 0.95 }}
          >
            <Tooltip>
              <strong>{p.country}</strong>
              <br />
              {p.units.join(", ")}
              {alert ? " · risk alert" : ""}
            </Tooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
