import React from 'react';
import { Card, Badge } from 'react-bootstrap';

const LocationCard = ({ location }) => {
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

  const getDifficultyColor = (difficulty) => {
    const colors = {
      easy: 'success',
      medium: 'warning',
      hard: 'danger',
      expert: 'dark'
    };
    return colors[difficulty] || 'secondary';
  };

  return (
    <Card className="h-100 shadow-sm border-0 location-card">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start mb-3">
          <Card.Title className="h5 mb-0 text-truncate">{location.name}</Card.Title>
          <Badge bg={getTypeBadge(location.type)} className="fs-6">
            {getTypeIcon(location.type)} {location.type}
          </Badge>
        </div>
        
        <Card.Text className="text-muted mb-3">
          {location.description}
        </Card.Text>
        
        <div className="mb-2">
          <Badge bg={getDifficultyColor(location.details.difficulty)} className="text-capitalize me-2">
            {location.details.difficulty}
          </Badge>
          <Badge bg="outline-secondary" className="text-dark border text-capitalize">
            {location.details.terrain}
          </Badge>
        </div>
        
        <div className="small text-muted">
          <div className="mb-1">
            <strong>📍 {location.address.city}, {location.address.state}</strong>
          </div>
          {location.createdBy && (
            <div>
              <em>Por: {location.createdBy.username}</em>
            </div>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default LocationCard;