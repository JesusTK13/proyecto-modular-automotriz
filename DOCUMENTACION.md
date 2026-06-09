# Documentación del Proyecto Modular - CUCEI

## Sistema Inteligente de Gestión y Análisis de Vehículos Usados

---

## 1. Metodología de Desarrollo: SCRUM

Se elige **SCRUM** como metodología de desarrollo ágil porque:
- Es iterativa e incremental, perfecta para proyectos modulares
- Permite adaptabilidad a cambios
- Fomenta la colaboración y la entrega frecuente de valor
- Se adapta a la estructura de proyectos por módulos en CUCEI

### Roles SCRUM:
- **Product Owner**: Define las funcionalidades y prioridades
- **Scrum Master**: Asegura el seguimiento de la metodología
- **Development Team**: Equipo de desarrollo

### Sprints Planificados:
1. **Sprint 1**: Definición de requerimientos y estructura del proyecto
2. **Sprint 2**: Implementación del Módulo 2 (Gestión de tecnologías de información)
3. **Sprint 3**: Implementación del Módulo 3 (Sistemas Robustos, Paralelos y Distribuidos)
4. **Sprint 4**: Implementación del Módulo 4 (Cómputo Flexible - SoftComputing)
5. **Sprint 5**: Pruebas, integración y documentación final

---

## 2. Módulo 2: Gestión de las Tecnologías de la Información

### 2.1 Modelado e Implementación del Sistema
- **Framework Backend**: Node.js con Express.js
- **ORM**: Sequelize para PostgreSQL
- **ODM**: Mongoose para MongoDB
- **Frontend**: React.js

### 2.2 Estándares, Normas, Algoritmos y Herramientas
- **Estándares**: RESTful API, JWT para autenticación
- **Normas**: Código limpio (Clean Code), convenciones de nombre en inglés
- **Herramientas**: 
  - Git para control de versiones
  - PostgreSQL (SQL) y MongoDB (NoSQL)
  - Postman para pruebas de API

### 2.3 Bases de Datos
- **PostgreSQL (Relacional)**: Almacena datos estructurados de usuarios y vehículos
- **MongoDB (NoSQL)**: Almacenamiento de logs, métricas y datos no estructurados de ML

### 2.4 Lenguajes de Programación
- **Backend**: JavaScript (Node.js)
- **Frontend**: JavaScript (React)
- **ML**: Python

---

## 3. Módulo 3: Sistemas Robustos, Paralelos y Distribuidos

### 3.1 Dominio de Algoritmos
- **WebSocket**: Para comunicación en tiempo real
- **Arquitectura de Microservicios**: Separación de backend y servicio de ML

### 3.2 Dominio de Herramientas
- **Socket.io**: Para WebSockets en Node.js
- **FastAPI**: Para el microservicio de ML

### 3.3 Distribución del Sistema
- El sistema está compuesto por **tres servicios distribuidos**:
  1. Frontend (React) - Puerto 3000
  2. Backend API (Node.js) - Puerto 3001
  3. Microservicio ML (Python/FastAPI) - Puerto 5000

### 3.4 Protocolos de Comunicación
- **HTTP/REST**: Comunicación entre frontend y backend
- **WebSocket**: Actualizaciones en tiempo real de nuevos vehículos
- **HTTP**: Comunicación entre backend y microservicio ML

### 3.5 Distribución del Trabajo en Entidades Funcionales
- **Cliente-Servidor**: Frontend como cliente, backend como servidor
- **Microservicios**: Servicio de ML independiente

### 3.6 Sistema Descentralizado
- **Sockets en tiempo real**: Los clientes se actualizan automáticamente cuando se agrega un nuevo vehículo
- **Componentes concurrentes**: Manejo de múltiples conexiones WebSocket simultáneas

---

## 4. Módulo 4: Cómputo Flexible (SoftComputing)

### 4.1 Rama de IA Aplicada
- **Aprendizaje Automático (Machine Learning)**: Regresión con Random Forest para predicción de precios de vehículos usados

### 4.2 Modelo Matemático
El algoritmo **Random Forest Regressor** es un método de ensamble que utiliza múltiples árboles de decisión para realizar predicciones. La fórmula para la predicción final es el promedio de las predicciones de cada árbol individual:

ŷ = (1/n) * Σᵢ₌₁ⁿ hᵢ(x)

Donde:
- ŷ = Predicción final
- n = Número de árboles en el bosque
- hᵢ(x) = Predicción del i-ésimo árbol para la entrada x

### 4.3 Justificación de la Selección del Algoritmo
Se elige Random Forest porque:
- Maneja bien características categóricas (marca, modelo, etc.)
- Robusto a overfitting
- Proporciona buena precisión en problemas de regresión
- Requiere poca preprocesamiento de datos

### 4.4 Datos de Muestra
- **Tamaño de la muestra**: 42 registros de vehículos
- **Características**: marca, modelo, año, kilometraje, tipo de combustible, transmisión
- **Variable objetivo**: precio del vehículo

---

## 5. Estructura del Proyecto
```
Modular/
├── backend/               # Backend Node.js + Express
│   ├── src/
│   │   ├── config/        # Configuración de BD
│   │   ├── models/        # Modelos Sequelize
│   │   └── routes/        # Rutas API
│   ├── package.json
│   └── .env.example
├── frontend/              # Frontend React
│   ├── public/
│   └── src/
├── ml-service/            # Microservicio de ML (Python)
│   ├── datos_muestra.csv  # Datos de entrenamiento
│   ├── train.py           # Script de entrenamiento
│   └── main.py            # API FastAPI
└── README.md
```

---

## 6. Cómo Ejecutar el Proyecto
1. Instalar PostgreSQL y MongoDB
2. Crear base de datos "automotriz" en PostgreSQL
3. Configurar variables de entorno en backend/.env
4. Instalar dependencias:
   - `cd backend && npm install`
   - `cd ../frontend && npm install`
   - `cd ../ml-service && pip install -r requirements.txt`
5. Entrenar modelo ML: `cd ml-service && python train.py`
6. Ejecutar servicios:
   - ML Service: `cd ml-service && python main.py`
   - Backend: `cd backend && npm run dev`
   - Frontend: `cd frontend && npm start`
