import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Profile from './pages/Profile';
import './App.css';

// Dados estáticos (substitui o backend)
const staticUsers = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@geooutdoor.com',
    password: 'admin123',
    profile: {
      bio: 'Administrador do GeoOutdoor - Apaixonado por aventuras ao ar livre!',
      experience: 'expert',
      interests: ['airsoft', 'camping', 'hiking']
    }
  }
];

const staticLocations = [
  {
    id: '1',
    name: 'Trilha da Pedra Bonita',
    type: 'hiking',
    description: 'Trilha incrível com vista panorâmica do Rio de Janeiro. Perfeita para quem busca contato com a natureza e belas paisagens.',
    coordinates: { latitude: -22.9584, longitude: -43.2772 },
    address: { city: 'Rio de Janeiro', state: 'RJ' },
    details: { difficulty: 'medium', terrain: 'mountain' },
    createdBy: '1',
    createdAt: new Date().toISOString()
  },
  {
    id: '2', 
    name: 'Camping Serra da Cantareira',
    type: 'camping',
    description: 'Acampamento familiar com estrutura completa na Serra da Cantareira. Ideal para famílias e grupos.',
    coordinates: { latitude: -23.4461, longitude: -46.6303 },
    address: { city: 'São Paulo', state: 'SP' },
    details: { difficulty: 'easy', terrain: 'forest' },
    createdBy: '1',
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Campo de Airsoft Tático',
    type: 'airsoft', 
    description: 'Campo profissional de airsoft com cenários variados. Possui área de CQB e woodland.',
    coordinates: { latitude: -23.5489, longitude: -46.6388 },
    address: { city: 'São Paulo', state: 'SP' },
    details: { difficulty: 'hard', terrain: 'urban' },
    createdBy: '1',
    createdAt: new Date().toISOString()
  }
];

function App() {
  const [user, setUser] = useState(null);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);

  // Carregar dados iniciais
  useEffect(() => {
    const savedUser = localStorage.getItem('geooutdoor_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    // Carregar locais do localStorage ou dados estáticos
    const savedLocations = localStorage.getItem('geooutdoor_locations');
    if (savedLocations) {
      setLocations(JSON.parse(savedLocations));
    } else {
      setLocations(staticLocations);
      localStorage.setItem('geooutdoor_locations', JSON.stringify(staticLocations));
    }
    
    setLoading(false);
  }, []);

  // Simular login (sem backend)
  const login = (email, password) => {
    const user = staticUsers.find(u => u.email === email && u.password === password);
    if (user) {
      const userData = { ...user };
      delete userData.password;
      setUser(userData);
      localStorage.setItem('geooutdoor_user', JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const register = (username, email, password) => {
    const newUser = {
      id: (staticUsers.length + 1).toString(),
      username,
      email,
      password,
      profile: {
        bio: 'Novo usuário do GeoOutdoor!',
        experience: 'beginner',
        interests: []
      }
    };
    
    staticUsers.push(newUser);
    const userData = { ...newUser };
    delete userData.password;
    
    setUser(userData);
    localStorage.setItem('geooutdoor_user', JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('geooutdoor_user');
  };

  const addLocation = (newLocation) => {
    const locationWithId = {
      ...newLocation,
      id: (locations.length + 1).toString(),
      createdAt: new Date().toISOString()
    };
    
    const updatedLocations = [locationWithId, ...locations];
    setLocations(updatedLocations);
    localStorage.setItem('geooutdoor_locations', JSON.stringify(updatedLocations));
  };

  const seedDemoData = () => {
    setLocations(staticLocations);
    localStorage.setItem('geooutdoor_locations', JSON.stringify(staticLocations));
    return true;
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="text-center">
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Carregando...</span>
          </div>
          <p className="mt-2 text-muted">Carregando GeoOutdoor...</p>
        </div>
      </div>
    );
  }

  return (
    <Router basename="/GeoOutdoor-Web">
      <div className="App">
        <Header user={user} onLogout={logout} />
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                locations={locations} 
                user={user} 
                onAddLocation={addLocation}
                onSeedData={seedDemoData}
              />
            } 
          />
          <Route 
            path="/login" 
            element={
              <Login onLogin={login} onRegister={register} />
            } 
          />
          <Route 
            path="/profile" 
            element={
              <Profile user={user} />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;