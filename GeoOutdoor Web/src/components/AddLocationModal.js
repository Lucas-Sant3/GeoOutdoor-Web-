import React, { useState } from 'react';
import { Modal, Form, Button, Row, Col, Alert } from 'react-bootstrap';

const AddLocationModal = ({ show, onHide, onAddLocation, user }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'hiking',
    description: '',
    coordinates: { latitude: -23.5505, longitude: -46.6333 },
    address: { city: '', state: '' },
    details: { difficulty: 'medium', terrain: 'forest' }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const locationData = {
        ...formData,
        createdBy: user.id
      };

      onAddLocation(locationData);
      onHide();
      
      // Reset form
      setFormData({
        name: '',
        type: 'hiking',
        description: '',
        coordinates: { latitude: -23.5505, longitude: -46.6333 },
        address: { city: '', state: '' },
        details: { difficulty: 'medium', terrain: 'forest' }
      });
    } catch (error) {
      setError('Erro ao adicionar local');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton className="modal-header">
        <Modal.Title>📍 Adicionar Novo Local</Modal.Title>
      </Modal.Header>
      
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Nome do Local *</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Ex: Trilha da Pedra Bonita"
                  required
                />
              </Form.Group>
            </Col>
            
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Tipo *</Form.Label>
                <Form.Select
                  value={formData.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  required
                >
                  <option value="hiking">🥾 Trilha</option>
                  <option value="camping">🏕️ Camping</option>
                  <option value="airsoft">🔫 Airsoft</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Descrição *</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Descreva o local, atrações, cuidados necessários..."
              required
            />
          </Form.Group>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Cidade *</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.address.city}
                  onChange={(e) => handleInputChange('address.city', e.target.value)}
                  placeholder="Ex: São Paulo"
                  required
                />
              </Form.Group>
            </Col>
            
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Estado *</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.address.state}
                  onChange={(e) => handleInputChange('address.state', e.target.value)}
                  placeholder="Ex: SP"
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Dificuldade</Form.Label>
                <Form.Select
                  value={formData.details.difficulty}
                  onChange={(e) => handleInputChange('details.difficulty', e.target.value)}
                >
                  <option value="easy">🟢 Fácil</option>
                  <option value="medium">🟡 Médio</option>
                  <option value="hard">🔴 Difícil</option>
                  <option value="expert">⚫ Expert</option>
                </Form.Select>
              </Form.Group>
            </Col>
            
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Terreno</Form.Label>
                <Form.Select
                  value={formData.details.terrain}
                  onChange={(e) => handleInputChange('details.terrain', e.target.value)}
                >
                  <option value="forest">🌲 Floresta</option>
                  <option value="mountain">⛰️ Montanha</option>
                  <option value="urban">🏙️ Urbano</option>
                  <option value="field">🌾 Campo</option>
                  <option value="beach">🏖️ Praia</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
        </Modal.Body>
        
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>
            Cancelar
          </Button>
          <Button variant="success" type="submit" disabled={loading}>
            {loading ? 'Adicionando...' : '📍 Adicionar Local'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default AddLocationModal;