import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface Hospital {
  id: string;
  name: string;
  distance: string;
  time: string;
  icuBeds: number;
  ventilators: number;
  traumaUnit: boolean;
  cardiacUnit: boolean;
  address: string;
  lat?: number;
  lng?: number;
}

interface MapViewProps {
  location: {
    latitude: number;
    longitude: number;
    accuracy: number;
  } | null;
  hospitals: Hospital[];
}

const MapView: React.FC<MapViewProps> = ({ location, hospitals }) => {
  if (!location) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">Location Not Available</h3>
        <p className="text-gray-500">Please enable location services to view the map</p>
      </div>
    );
  }

  const userPosition: [number, number] = [location.latitude, location.longitude];

  // Custom hospital marker icon
  const hospitalIcon = L.icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  // Custom user location icon
  const userIcon = L.icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Live Location Map</h3>
            <p className="text-sm text-gray-500">
              Showing your location and {hospitals.length} nearby hospitals
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 rounded-lg">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-xs font-medium text-blue-700">You</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-red-100 rounded-lg">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-xs font-medium text-red-700">Hospitals</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="h-96 lg:h-[500px]">
        <MapContainer 
          center={userPosition} 
          zoom={14} 
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* User Location Marker */}
          <Marker position={userPosition} icon={userIcon}>
            <Popup>
              <div className="p-2">
                <p className="font-bold text-gray-900 mb-1">Your Location</p>
                <p className="text-sm text-gray-600">
                  {location.latitude.toFixed(6)}° N, {location.longitude.toFixed(6)}° E
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Accuracy: ±{Math.round(location.accuracy)} meters
                </p>
              </div>
            </Popup>
          </Marker>
          
          {/* User Location Circle */}
          <Circle
            center={userPosition}
            radius={location.accuracy}
            pathOptions={{ 
              color: '#3b82f6', 
              fillColor: '#3b82f6', 
              fillOpacity: 0.1 
            }}
          />
          
          {/* Hospital Markers */}
          {hospitals.map((hospital) => {
            if (!hospital.lat || !hospital.lng) return null;
            return (
              <Marker 
                key={hospital.id} 
                position={[hospital.lat, hospital.lng]} 
                icon={hospitalIcon}
              >
                <Popup>
                  <div className="p-2 max-w-xs">
                    <p className="font-bold text-gray-900 mb-1">{hospital.name}</p>
                    <p className="text-sm text-gray-600 mb-2">{hospital.address}</p>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                        {hospital.distance}
                      </span>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">
                        {hospital.time}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1 text-xs">
                      <div className="flex items-center gap-1">
                        <span className="text-gray-500">ICU:</span>
                        <span className={`font-medium ${hospital.icuBeds > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {hospital.icuBeds}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-gray-500">Vent:</span>
                        <span className={`font-medium ${hospital.ventilators > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {hospital.ventilators}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-gray-500">Trauma:</span>
                        <span className={`font-medium ${hospital.traumaUnit ? 'text-green-600' : 'text-red-600'}`}>
                          {hospital.traumaUnit ? 'Yes' : 'No'}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-gray-500">Cardiac:</span>
                        <span className={`font-medium ${hospital.cardiacUnit ? 'text-green-600' : 'text-red-600'}`}>
                          {hospital.cardiacUnit ? 'Yes' : 'No'}
                        </span>
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
      
      <div className="p-4 bg-gray-50 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm">
          <p className="text-gray-600">
            <span className="font-medium">Zoom:</span> Use mouse wheel or +/- buttons
          </p>
          <p className="text-gray-600">
            <span className="font-medium">Pan:</span> Click and drag
          </p>
        </div>
      </div>
    </div>
  );
};

export default MapView;
