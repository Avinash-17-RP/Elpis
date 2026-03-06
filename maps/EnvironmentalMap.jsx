import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, LayersControl, LayerGroup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const EnvironmentalMap = ({ mapPoints }) => (
  <div className="h-96 md:h-[28rem] rounded-2xl overflow-hidden bg-white/5 border border-white/10">
    <MapContainer center={[37.76, -122.45]} zoom={11} scrollWheelZoom className="h-full w-full">
      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <LayersControl position="topright">
        <LayersControl.Overlay checked name="AQI Markers">
          <LayerGroup>
            {mapPoints.aqiMarkers.map((point) => (
              <CircleMarker
                key={point.name}
                center={point.coords}
                pathOptions={{ color: '#22d3ee', fillColor: '#22d3ee', fillOpacity: 0.5 }}
                radius={10}
              >
                <Popup>
                  <div className="text-sm font-semibold">{point.name}</div>
                  <div className="text-xs">AQI: {point.aqi}</div>
                </Popup>
              </CircleMarker>
            ))}
          </LayerGroup>
        </LayersControl.Overlay>

        <LayersControl.Overlay name="Pollution Hotspots">
          <LayerGroup>
            {mapPoints.hotspots.map((spot) => (
              <CircleMarker
                key={spot.name}
                center={spot.coords}
                pathOptions={{ color: '#f97316', fillColor: '#f97316', fillOpacity: 0.45 }}
                radius={14 * spot.intensity}
              >
                <Popup>
                  <div className="text-sm font-semibold">{spot.name}</div>
                  <div className="text-xs">Intensity: {(spot.intensity * 100).toFixed(0)}%</div>
                </Popup>
              </CircleMarker>
            ))}
          </LayerGroup>
        </LayersControl.Overlay>

        <LayersControl.Overlay name="Selectable Regions">
          <LayerGroup>
            {mapPoints.regions.map((region) => (
              <CircleMarker
                key={region.name}
                center={region.coords}
                radius={region.radius / 1000}
                pathOptions={{ color: '#34d399', fillColor: '#34d399', fillOpacity: 0.12 }}
              >
                <Popup>
                  <div className="text-sm font-semibold">{region.name}</div>
                  <div className="text-xs">Radius: {(region.radius / 1000).toFixed(1)} km</div>
                </Popup>
              </CircleMarker>
            ))}
          </LayerGroup>
        </LayersControl.Overlay>
      </LayersControl>
    </MapContainer>
  </div>
);

export default EnvironmentalMap;
