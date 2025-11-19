const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'build')));

// Dados simulados
let locations = [
  {
    id: 1,
    name: 'Trilha da Pedra Bonita',
    type: 'hiking',
    coordinates: [-22.9587, -43.2777],
    difficulty: 'Moderada',
    distance: '3.2 km',
    duration: '2 horas',
    description: 'Trilha com vista panorâmica incrível da cidade'
  },
  {
    id: 2,
    name: 'Parque Nacional da Tijuca',
    type: 'park',
    coordinates: [-22.9722, -43.2236],
    difficulty: 'Fácil',
    distance: 'Vários percursos',
    duration: 'Variável',
    description: 'Maior floresta urbana do mundo'
  },
  {
    id: 3,
    name: 'Cachoeira do Horto',
    type: 'waterfall',
    coordinates: [-22.9478, -43.2908],
    difficulty: 'Moderada',
    distance: '4.5 km',
    duration: '3 horas',
    description: 'Linda cachoeira no coração da floresta'
  }
];

let events = [
  {
    id: 1,
    title: 'Caminhada Noturna',
    locationId: 1,
    date: '2024-03-15',
    time: '18:00',
    participants: 12,
    description: 'Caminhada noturna com guia especializado'
  },
  {
    id: 2,
    title: 'Observação de Aves',
    locationId: 2,
    date: '2024-03-20',
    time: '06:00',
    participants: 8,
    description: 'Atividade de observação de aves com biólogo'
  }
];

// Rotas da API
app.get('/api/locations', (req, res) => {
  res.json(locations);
});

app.post('/api/locations', (req, res) => {
  const newLocation = {
    id: locations.length + 1,
    ...req.body
  };
  locations.push(newLocation);
  res.status(201).json(newLocation);
});

app.get('/api/events', (req, res) => {
  res.json(events);
});

app.post('/api/events', (req, res) => {
  const newEvent = {
    id: events.length + 1,
    ...req.body
  };
  events.push(newEvent);
  res.status(201).json(newEvent);
});

// Rota para servir o React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});