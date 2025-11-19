import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Tab, Tabs } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin, onRegister }) => {
  const [activeTab, setActiveTab] = useState('login');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let success = false;
      
      if (activeTab === 'login') {
        success = onLogin(formData.email, formData.password);
        if (!success) {
          setError('Email ou senha incorretos');
        }
      } else {
        success = onRegister(formData.username, formData.email, formData.password);
        if (!success) {
          setError('Erro ao criar conta');
        }
      }

      if (success) {
        navigate('/');
      }
    } catch (error) {
      setError('Erro ao processar solicitação');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setLoading(true);
    const success = onLogin('admin@geooutdoor.com', 'admin123');
    if (success) {
      navigate('/');
    } else {
      setError('Erro ao fazer login demo');
    }
    setLoading(false);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setFormData({
      username: '',
      email: '',
      password: ''
    });
    setError('');
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={6} lg={5}>
          <Card className="shadow border-0">
            <Card.Body className="p-4">
              <div className="text-center mb-4">
                <h2 className="text-success mb-3">🌲 GeoOutdoor</h2>
                <p className="text-muted">Sua aventura começa aqui</p>
              </div>

              {error && (
                <Alert variant="danger" dismissible onClose={() => setError('')}>
                  {error}
                </Alert>
              )}

              <Tabs
                activeKey={activeTab}
                onSelect={(tab) => {
                  setActiveTab(tab);
                  resetForm();
                }}
                className="mb-4"
                justify
              >
                <Tab eventKey="login" title="🔑 Entrar">
                  <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="seu@email.com"
                        required
                        disabled={loading}
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label>Senha</Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="Sua senha"
                        required
                        disabled={loading}
                      />
                    </Form.Group>

                    <Button 
                      variant="success" 
                      type="submit" 
                      className="w-100 mb-3 py-2 fw-semibold"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Entrando...
                        </>
                      ) : (
                        '🔑 Entrar na Conta'
                      )}
                    </Button>
                  </Form>
                </Tab>

                <Tab eventKey="register" title="👤 Cadastrar">
                  <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                      <Form.Label>Username</Form.Label>
                      <Form.Control
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        placeholder="Seu username"
                        required
                        disabled={loading}
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="seu@email.com"
                        required
                        disabled={loading}
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label>Senha</Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="Sua senha"
                        required
                        disabled={loading}
                      />
                    </Form.Group>

                    <Button 
                      variant="success" 
                      type="submit" 
                      className="w-100 py-2 fw-semibold"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Criando conta...
                        </>
                      ) : (
                        '👤 Criar Nova Conta'
                      )}
                    </Button>
                  </Form>
                </Tab>
              </Tabs>

              <div className="text-center">
                <hr />
                <p className="text-muted mb-3">Quer testar rapidamente?</p>
                <Button 
                  variant="outline-success" 
                  className="w-100 py-2 fw-semibold"
                  onClick={handleDemoLogin}
                  disabled={loading}
                >
                  🚀 Entrar como Demo
                </Button>
                <small className="text-muted d-block mt-2">
                  Email: admin@geooutdoor.com | Senha: admin123
                </small>
              </div>

              <div className="text-center mt-4">
                <Button 
                  variant="outline-secondary" 
                  size="sm"
                  onClick={() => navigate('/')}
                >
                  ← Voltar para o Mapa
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;