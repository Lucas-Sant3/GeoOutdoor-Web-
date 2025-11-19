import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Card, Badge } from 'react-bootstrap';
import 'leaflet/dist/leaflet.css';

// Fix para ícones do Leaflet
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const getTypeBadge = (type) => {
  const variants = {
    airsoft: 'danger',
    camping: 'success',
    hiking: 'primary'
  };
  return variants[type] || 'secondary';
};

const getTypeIcon = (type) => {
  const icons = {
    airsoft: '🔫',
    camping: '🏕️',
    hiking: '🥾'
  };
  return icons[type] || '📍';
};

const Map = ({ locations, center = [-23.5505, -46.6333], height = '500px' }) => {
  return (
    <div className="map-container">
      <MapContainer 
        center={center} 
        zoom={10} 
        style={{ height, width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        
        {locations.map((location) => (
          <Marker 
            key={location.id} 
            position={[location.coordinates.latitude, location.coordinates.longitude]}
          >
            <Popup>
              <Card style={{ width: '250px', border: 'none' }}>
                <Card.Body className="p-3">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <Card.Title className="h6 mb-0">{location.name}</Card.Title>
                    <Badge bg={getTypeBadge(location.type)} className="text-capitalize">
                      {getTypeIcon(location.type)} {location.type}
                    </Badge>
                  </div>
                  
                  <Card.Text className="small text-muted mb-2">
                    {location.description}
                  </Card.Text>
                  
                  <div className="small">
                    <div className="mb-1">
                      <strong>📍 {location.address.city}, {location.address.state}</strong>
                    </div>
                    <div className="mb-1">
                      <strong>Dificuldade:</strong> 
                      <Badge bg="outline-secondary" className="ms-1 text-capitalize">
                        {location.details.difficulty}
                      </Badge>
                    </div>
                    <div className="mb-1">
                      <strong>Terreno:</strong> 
                      <span className="text-capitalize">{location.details.terrain}</span>
                    </div>
                    {location.createdBy && (
                      <div className="text-muted">
                        <small>Adicionado por: {location.createdBy.username}</small>
                      </div>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default Map;