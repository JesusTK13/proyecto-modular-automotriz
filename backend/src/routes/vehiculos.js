const express = require('express');
const router = express.Router();
const Vehiculo = require('../models/Vehiculo');
const axios = require('axios');

router.get('/', async (req, res) => {
  try {
    const vehiculos = await Vehiculo.findAll();
    res.json(vehiculos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const vehiculo = await Vehiculo.create(req.body);
    req.io.emit('nuevoVehiculo', vehiculo);
    res.status(201).json(vehiculo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/predecir', async (req, res) => {
  try {
    console.log('Recibida solicitud de predicción:', req.body);
    const mlServiceUrl = process.env.ML_SERVICE_URL || 'http://localhost:5000';
    console.log('Llamando a ML service en:', `${mlServiceUrl}/predecir`);
    const response = await axios.post(`${mlServiceUrl}/predecir`, req.body);
    console.log('Respuesta de ML service:', response.data);
    res.json(response.data);
  } catch (error) {
    console.error('Error en predicción:', error.response?.data || error.message);
    res.status(500).json({ error: 'Error al conectar con el servicio de ML', detalles: error.message });
  }
});

module.exports = router;
