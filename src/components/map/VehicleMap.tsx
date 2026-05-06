import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useMemo, useRef } from 'react';
import type { Position, TrackPoint, Vehicle } from '../../domain/models';

const markerIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconAnchor: [12, 41],
});

export function VehicleMap({ vehicles, positions, track = [] }: { vehicles: Vehicle[]; positions: Position[]; track?: TrackPoint[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerLayerRef = useRef<L.LayerGroup | null>(null);
  const trackLayerRef = useRef<L.LayerGroup | null>(null);

  const vehicleById = useMemo(() => new Map(vehicles.map((vehicle) => [vehicle.id, vehicle])), [vehicles]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    mapRef.current = L.map(containerRef.current, { zoomControl: true }).setView([40.73, -73.99], 7);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(mapRef.current);
    markerLayerRef.current = L.layerGroup().addTo(mapRef.current);
    trackLayerRef.current = L.layerGroup().addTo(mapRef.current);
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const markerLayer = markerLayerRef.current;
    const trackLayer = trackLayerRef.current;
    if (!map || !markerLayer || !trackLayer) return;

    markerLayer.clearLayers();
    trackLayer.clearLayers();

    const bounds = L.latLngBounds([]);
    positions.forEach((position) => {
      const vehicle = vehicleById.get(position.vehicleId);
      const marker = L.marker([position.latitude, position.longitude], { icon: markerIcon }).bindPopup(
        `<strong>${vehicle?.name ?? position.vehicleId}</strong><br />${position.address ?? 'Unknown address'}<br />${position.speedKph} km/h`,
      );
      marker.addTo(markerLayer);
      bounds.extend([position.latitude, position.longitude]);
    });

    if (track.length > 0) {
      const points = track.map((point) => [point.latitude, point.longitude] as L.LatLngTuple);
      L.polyline(points, { color: '#0f69b8', weight: 4, opacity: 0.8 }).addTo(trackLayer);
      points.forEach((point) => bounds.extend(point));
    }

    if (bounds.isValid()) map.fitBounds(bounds.pad(0.25), { maxZoom: 12 });
  }, [positions, track, vehicleById]);

  return <div ref={containerRef} className="h-[420px] overflow-hidden rounded-2xl shadow-panel ring-1 ring-slate-200" aria-label="Vehicle map" />;
}
