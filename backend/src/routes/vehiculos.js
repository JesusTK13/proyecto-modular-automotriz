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
    const response = await axios.post(`${process.env.ML_SERVICE_URL}/predecir`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Error al conectar con el servicio de ML' });
  }
});

module.exports = router;
