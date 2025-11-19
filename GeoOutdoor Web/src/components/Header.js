import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Header = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <Navbar bg="success" variant="dark" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-3">
          🌲 GeoOutdoor
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link 
              as={Link} 
              to="/" 
              className={location.pathname === '/' ? 'fw-bold' : ''}
            >
              🗺️ Mapa
            </Nav.Link>
          </Nav>
          
          <Nav className="align-items-center">
            {user ? (
              <>
                <Nav.Link as={Link} to="/profile" className="me-3">
                  👤 {user.username}
                </Nav.Link>
                <Button 
                  variant="outline-light" 
                  size="sm"
                  onClick={handleLogout}
                >
                  🚪 Sair
                </Button>
              </>
            ) : (
              <Button 
                as={Link} 
                to="/login" 
                variant="outline-light" 
                size="sm"
              >
                🔑 Entrar
              </Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;