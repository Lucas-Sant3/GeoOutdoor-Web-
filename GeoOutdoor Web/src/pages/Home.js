import React, { useState } from 'react';
import { Container, Row, Col, Button, Alert, Badge } from 'react-bootstrap';
import Map from '../components/Map';
import LocationCard from '../components/LocationCard';
import AddLocationModal from '../components/AddLocationModal';

const Home = ({ locations, user, onAddLocation, onSeedData }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDemoAlert, setShowDemoAlert] = useState(true);

  const handleSeedDatabase = () => {
    const success = onSeedData();
    if (success) {
      alert('✅ Dados demo carregados com sucesso!');
      window.location.reload();
    }
  };

  const getLocationsByType = (type) => {
    return locations.filter(location => location.type === type);
  };

  const locationTypes = {
    hiking: { name: 'Trilhas e Caminhadas', icon: '🥾' },
    camping: { name: 'Áreas de Camping', icon: '🏕️' },
    airsoft: { name: 'Campos de Airsoft', icon: '🔫' }
  };

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <div className="hero-gradient text-white py-5">
        <Container>
          <Row className="text-center">
            <Col>
              <h1 className="display-4 fw-bold mb-3">
                🌲 GeoOutdoor
              </h1>
              <p className="lead mb-4">
                Descubra os melhores locais para aventuras ao ar livre perto de você
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                {!user ? (
                  <Button 
                    variant="outline-light" 
                    size="lg" 
                    href="#/login"
                  >
                    🔑 Fazer Login
                  </Button>
                ) : (
                  <Button 
                    variant="light" 
                    size="lg"
                    onClick={() => setShowAddModal(true)}
                  >
                    📍 Adicionar Local
                  </Button>
                )}
                <Button 
                  variant="outline-light" 
                  size="lg"
                  onClick={handleSeedDatabase}
                >
                  🗃️ Carregar Dados Demo
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Demo Alert */}
      {showDemoAlert && locations.length === 0 && (
        <Container className="mt-4">
          <Alert variant="info" dismissible onClose={() => setShowDemoAlert(false)}>
            <Alert.Heading>🎯 Bem-vindo ao GeoOutdoor!</Alert.Heading>
            <p className="mb-2">
              Para começar, clique em <strong>"Carregar Dados Demo"</strong> para ver locais de exemplo 
              ou faça login para adicionar seus próprios locais.
            </p>
            <p className="mb-0">
              <strong>Usuário demo:</strong> admin@geooutdoor.com | <strong>Senha:</strong> admin123
            </p>
          </Alert>
        </Container>
      )}

      {/* Stats */}
      {locations.length > 0 && (
        <Container className="my-4">
          <Row className="text-center">
            <Col>
              <div className="d-flex justify-content-center gap-5 flex-wrap">
                <div className="text-center">
                  <h3 className="text-success mb-1">{locations.length}</h3>
                  <small className="text-muted">Locais Totais</small>
                </div>
                <div className="text-center">
                  <h3 className="text-success mb-1">{getLocationsByType('hiking').length}</h3>
                  <small className="text-muted">🥾 Trilhas</small>
                </div>
                <div className="text-center">
                  <h3 className="text-success mb-1">{getLocationsByType('camping').length}</h3>
                  <small className="text-muted">🏕️ Campings</small>
                </div>
                <div className="text-center">
                  <h3 className="text-success mb-1">{getLocationsByType('airsoft').length}</h3>
                  <small className="text-muted">🔫 Campos Airsoft</small>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      )}

      {/* Map Section */}
      <Container className="my-5">
        <Row className="mb-4">
          <Col>
            <h2 className="d-flex align-items-center gap-2">
              🗺️ Mapa Interativo
              {locations.length > 0 && (
                <Badge bg="success" className="fs-6">
                  {locations.length} {locations.length === 1 ? 'local' : 'locais'}
                </Badge>
              )}
            </h2>
            <p className="text-muted mb-0">
              Clique nos marcadores para ver detalhes dos locais
            </p>
          </Col>
        </Row>
        
        {locations.length > 0 ? (
          <Map locations={locations} />
        ) : (
          <div className="text-center py-5 bg-light rounded">
            <h4 className="text-muted mb-3">🗺️ Nenhum local no mapa</h4>
            <p className="text-muted mb-4">Carregue os dados de demonstração para ver locais no mapa</p>
            <Button variant="success" size="lg" onClick={handleSeedDatabase}>
              🗃️ Carregar Dados Demo
            </Button>
          </div>
        )}
      </Container>

      {/* Locations Grid */}
      {locations.length > 0 && (
        <Container className="my-5">
          <Row className="mb-4">
            <Col>
              <h2>📍 Locais para Explorar</h2>
              <p className="text-muted">
                Descubra aventuras incríveis perto de você
              </p>
            </Col>
          </Row>

          {Object.entries(locationTypes).map(([type, typeInfo]) => {
            const typeLocations = getLocationsByType(type);
            if (typeLocations.length === 0) return null;

            return (
              <div key={type} className="mb-5">
                <h4 className="mb-3">
                  {typeInfo.icon} {typeInfo.name}
                  <Badge bg="outline-success" className="ms-2 fs-6">
                    {typeLocations.length}
                  </Badge>
                </h4>
                <Row>
                  {typeLocations.map(location => (
                    <Col key={location.id} lg={4} md={6} className="mb-4">
                      <LocationCard location={location} />
                    </Col>
                  ))}
                </Row>
              </div>
            );
          })}
        </Container>
      )}

      {/* Empty State */}
      {locations.length === 0 && (
        <Container className="my-5">
          <Row>
            <Col className="text-center py-5">
              <div className="text-muted mb-4">
                <h4>📝 Nenhum local cadastrado</h4>
                <p>Comece carregando os dados de demonstração ou faça login para adicionar seus próprios locais!</p>
              </div>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Button variant="success" size="lg" onClick={handleSeedDatabase}>
                  🗃️ Carregar Dados Demo
                </Button>
                {!user && (
                  <Button variant="outline-success" size="lg" href="#/login">
                    🔑 Fazer Login
                  </Button>
                )}
              </div>
            </Col>
          </Row>
        </Container>
      )}

      {/* Add Location Modal */}
      {user && (
        <AddLocationModal
          show={showAddModal}
          onHide={() => setShowAddModal(false)}
          onAddLocation={onAddLocation}
          user={user}
        />
      )}
    </div>
  );
};

export default Home;