import React from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Profile = ({ user }) => {
  const navigate = useNavigate();

  const getExperienceBadge = (exp) => {
    const variants = {
      beginner: 'success',
      intermediate: 'warning',
      expert: 'danger'
    };
    return variants[exp] || 'secondary';
  };

  const getExperienceText = (exp) => {
    const texts = {
      beginner: 'Iniciante',
      intermediate: 'Intermediário',
      expert: 'Avançado'
    };
    return texts[exp] || exp;
  };

  const getInterestBadge = (interest) => {
    const variants = {
      airsoft: 'danger',
      camping: 'success',
      hiking: 'primary'
    };
    return variants[interest] || 'secondary';
  };

  const getInterestIcon = (interest) => {
    const icons = {
      airsoft: '🔫',
      camping: '🏕️',
      hiking: '🥾'
    };
    return icons[interest] || '🎯';
  };

  const getInterestText = (interest) => {
    const texts = {
      airsoft: 'Airsoft',
      camping: 'Camping',
      hiking: 'Trilhas'
    };
    return texts[interest] || interest;
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <Container className="py-5 fade-in">
      <Row className="justify-content-center">
        <Col lg={8}>
          <Card className="shadow border-0">
            <Card.Body className="p-4">
              {/* Header */}
              <Row className="align-items-center mb-4">
                <Col xs="auto">
                  <div 
                    className="rounded-circle bg-success d-flex align-items-center justify-content-center text-white fw-bold shadow"
                    style={{ width: '80px', height: '80px', fontSize: '2rem' }}
                  >
                    {user.username?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                </Col>
                <Col>
                  <h2 className="mb-1">@{user.username}</h2>
                  <p className="text-muted mb-2">{user.email}</p>
                  {user.profile?.experience && (
                    <Badge bg={getExperienceBadge(user.profile.experience)} className="text-capitalize fs-6">
                      {getExperienceText(user.profile.experience)}
                    </Badge>
                  )}
                </Col>
              </Row>

              {/* Bio */}
              {user.profile?.bio && (
                <Card className="bg-light border-0 mb-4">
                  <Card.Body>
                    <h5 className="card-title d-flex align-items-center gap-2 mb-3">
                      <span className="fs-4">👤</span>
                      <span>Sobre</span>
                    </h5>
                    <p className="card-text mb-0">{user.profile.bio}</p>
                  </Card.Body>
                </Card>
              )}

              {/* Interests */}
              {user.profile?.interests && user.profile.interests.length > 0 && (
                <Card className="bg-light border-0 mb-4">
                  <Card.Body>
                    <h5 className="card-title d-flex align-items-center gap-2 mb-3">
                      <span className="fs-4">❤️</span>
                      <span>Interesses</span>
                    </h5>
                    <div className="d-flex flex-wrap gap-2">
                      {user.profile.interests.map((interest, index) => (
                        <Badge 
                          key={index}
                          bg={getInterestBadge(interest)}
                          className="fs-6 p-2 d-flex align-items-center gap-1"
                        >
                          {getInterestIcon(interest)} {getInterestText(interest)}
                        </Badge>
                      ))}
                    </div>
                  </Card.Body>
                </Card>
              )}

              {/* Stats */}
              <Card className="bg-light border-0 mb-4">
                <Card.Body>
                  <h5 className="card-title d-flex align-items-center gap-2 mb-3">
                    <span className="fs-4">📊</span>
                    <span>Estatísticas</span>
                  </h5>
                  <Row className="text-center">
                    <Col>
                      <div className="h4 text-success mb-1">0</div>
                      <small className="text-muted">Locais Adicionados</small>
                    </Col>
                    <Col>
                      <div className="h4 text-success mb-1">0</div>
                      <small className="text-muted">Avaliações</small>
                    </Col>
                    <Col>
                      <div className="h4 text-success mb-1">0</div>
                      <small className="text-muted">Amigos</small>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>

              {/* Account Info */}
              <Card className="bg-light border-0 mb-4">
                <Card.Body>
                  <h5 className="card-title d-flex align-items-center gap-2 mb-3">
                    <span className="fs-4">📝</span>
                    <span>Informações da Conta</span>
                  </h5>
                  <Row>
                    <Col md={6}>
                      <div className="mb-2">
                        <strong>Username:</strong> {user.username}
                      </div>
                      <div className="mb-2">
                        <strong>Email:</strong> {user.email}
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-2">
                        <strong>Membro desde:</strong> {new Date().toLocaleDateString('pt-BR')}
                      </div>
                      <div>
                        <strong>Status:</strong> <Badge bg="success">Ativo</Badge>
                      </div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>

              {/* Actions */}
              <div className="text-center mt-4">
                <Button variant="success" className="me-2 mb-2">
                  ✏️ Editar Perfil
                </Button>
                <Button variant="outline-primary" className="me-2 mb-2">
                  ⚙️ Configurações
                </Button>
                <Button 
                  variant="outline-secondary" 
                  className="mb-2"
                  onClick={() => navigate('/')}
                >
                  🗺️ Voltar ao Mapa
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;