import React, { useState, useEffect } from 'react';
import axios from 'axios';
import io from 'socket.io-client';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';
const api = axios.create({ baseURL: `${API_URL}/api` });
const socket = io(API_URL);

function App() {
  const [vehiculos, setVehiculos] = useState([]);
  const [nuevoVehiculo, setNuevoVehiculo] = useState({
    marca: '',
    modelo: '',
    anio: '',
    kilometraje: '',
    tipoCombustible: 'Gasolina',
    transmision: 'Automatico',
    color: '',
    precio: ''
  });
  const [prediccion, setPrediccion] = useState({
    marca: '',
    modelo: '',
    anio: '',
    kilometraje: '',
    tipo_combustible: 'Gasolina',
    transmision: 'Automatico'
  });
  const [precioPredicho, setPrecioPredicho] = useState(null);

  useEffect(() => {
    cargarVehiculos();
    
    socket.on('nuevoVehiculo', (vehiculo) => {
      setVehiculos(prev => [...prev, vehiculo]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const cargarVehiculos = async () => {
    try {
      const response = await api.get('/vehiculos');
      setVehiculos(response.data);
    } catch (error) {
      console.error('Error al cargar vehículos:', error);
    }
  };

  const handleSubmitVehiculo = async (e) => {
    e.preventDefault();
    try {
      await api.post('/vehiculos', {
        marca: nuevoVehiculo.marca,
        modelo: nuevoVehiculo.modelo,
        anio: parseInt(nuevoVehiculo.anio),
        kilometraje: parseInt(nuevoVehiculo.kilometraje),
        tipoCombustible: nuevoVehiculo.tipoCombustible,
        transmision: nuevoVehiculo.transmision,
        color: nuevoVehiculo.color,
        precio: parseFloat(nuevoVehiculo.precio)
      });
    } catch (error) {
      console.error('Error al crear vehículo:', error);
    }
  };

  const handlePrediccion = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/vehiculos/predecir', {
        ...prediccion,
        anio: parseInt(prediccion.anio),
        kilometraje: parseInt(prediccion.kilometraje)
      });
      setPrecioPredicho(response.data.precio_predicho);
    } catch (error) {
      console.error('Error al predecir precio:', error);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🚗 Sistema Inteligente de Gestión de Vehículos Usados</h1>
        <p>Proyecto Modular - CUCEI</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div>
          <div className="card">
            <h2>Agregar Nuevo Vehículo</h2>
            <form onSubmit={handleSubmitVehiculo}>
              <div className="form-group">
                <label>Marca</label>
                <input
                  type="text"
                  value={nuevoVehiculo.marca}
                  onChange={(e) => setNuevoVehiculo({...nuevoVehiculo, marca: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Modelo</label>
                <input
                  type="text"
                  value={nuevoVehiculo.modelo}
                  onChange={(e) => setNuevoVehiculo({...nuevoVehiculo, modelo: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Año</label>
                <input
                  type="number"
                  value={nuevoVehiculo.anio}
                  onChange={(e) => setNuevoVehiculo({...nuevoVehiculo, anio: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Kilometraje</label>
                <input
                  type="number"
                  value={nuevoVehiculo.kilometraje}
                  onChange={(e) => setNuevoVehiculo({...nuevoVehiculo, kilometraje: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Tipo de Combustible</label>
                <select
                  value={nuevoVehiculo.tipoCombustible}
                  onChange={(e) => setNuevoVehiculo({...nuevoVehiculo, tipoCombustible: e.target.value})}
                >
                  <option>Gasolina</option>
                  <option>Diesel</option>
                  <option>Electrico</option>
                  <option>Hibrido</option>
                </select>
              </div>
              <div className="form-group">
                <label>Transmisión</label>
                <select
                  value={nuevoVehiculo.transmision}
                  onChange={(e) => setNuevoVehiculo({...nuevoVehiculo, transmision: e.target.value})}
                >
                  <option>Automatico</option>
                  <option>Manual</option>
                </select>
              </div>
              <div className="form-group">
                <label>Color</label>
                <input
                  type="text"
                  value={nuevoVehiculo.color}
                  onChange={(e) => setNuevoVehiculo({...nuevoVehiculo, color: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Precio</label>
                <input
                  type="number"
                  value={nuevoVehiculo.precio}
                  onChange={(e) => setNuevoVehiculo({...nuevoVehiculo, precio: e.target.value})}
                  required
                />
              </div>
              <button type="submit" className="btn">Agregar Vehículo</button>
            </form>
          </div>

          <div className="card">
            <h2>🤖 Predicción de Precio con IA</h2>
            <form onSubmit={handlePrediccion}>
              <div className="form-group">
                <label>Marca</label>
                <input
                  type="text"
                  value={prediccion.marca}
                  onChange={(e) => setPrediccion({...prediccion, marca: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Modelo</label>
                <input
                  type="text"
                  value={prediccion.modelo}
                  onChange={(e) => setPrediccion({...prediccion, modelo: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Año</label>
                <input
                  type="number"
                  value={prediccion.anio}
                  onChange={(e) => setPrediccion({...prediccion, anio: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Kilometraje</label>
                <input
                  type="number"
                  value={prediccion.kilometraje}
                  onChange={(e) => setPrediccion({...prediccion, kilometraje: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Tipo de Combustible</label>
                <select
                  value={prediccion.tipo_combustible}
                  onChange={(e) => setPrediccion({...prediccion, tipo_combustible: e.target.value})}
                >
                  <option>Gasolina</option>
                  <option>Diesel</option>
                  <option>Electrico</option>
                  <option>Hibrido</option>
                </select>
              </div>
              <div className="form-group">
                <label>Transmisión</label>
                <select
                  value={prediccion.transmision}
                  onChange={(e) => setPrediccion({...prediccion, transmision: e.target.value})}
                >
                  <option>Automatico</option>
                  <option>Manual</option>
                </select>
              </div>
              <button type="submit" className="btn">Predecir Precio</button>
            </form>
            {precioPredicho && (
              <div className="prediccion-result">
                <h3>Precio Predicho:</h3>
                <p className="precio">${precioPredicho.toLocaleString()}</p>
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <h2>📋 Lista de Vehículos</h2>
          <div className="vehiculo-list">
            {vehiculos.map((vehiculo) => (
              <div key={vehiculo.id} className="vehiculo-card">
                <h3>{vehiculo.marca} {vehiculo.modelo}</h3>
                <p>Año: {vehiculo.anio}</p>
                <p>Kilometraje: {vehiculo.kilometraje.toLocaleString()} km</p>
                <p>Combustible: {vehiculo.tipoCombustible}</p>
                <p>Transmisión: {vehiculo.transmision}</p>
                <p>Color: {vehiculo.color}</p>
                <p className="precio">${vehiculo.precio.toLocaleString()}</p>
                <p>Estado: {vehiculo.estado}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
