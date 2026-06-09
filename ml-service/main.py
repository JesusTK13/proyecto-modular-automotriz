from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import pandas as pd
import os

app = FastAPI(title="ML Service - Predicción de Precios de Vehículos")

model_path = os.path.join(os.path.dirname(__file__), 'modelo_precios.pkl')
model = None

class DatosVehiculo(BaseModel):
    marca: str
    modelo: str
    anio: int
    kilometraje: int
    tipo_combustible: str
    transmision: str

def cargar_modelo():
    global model
    if model is None and os.path.exists(model_path):
        model = joblib.load(model_path)
    return model

@app.post("/predecir")
async def predecir_precio(datos: DatosVehiculo):
    model = cargar_modelo()
    if model is None:
        return {"error": "Modelo no entrenado. Ejecuta train.py primero."}
    
    df = pd.DataFrame([{
        'marca': datos.marca,
        'modelo': datos.modelo,
        'anio': datos.anio,
        'kilometraje': datos.kilometraje,
        'tipo_combustible': datos.tipo_combustible,
        'transmision': datos.transmision
    }])
    
    precio = model.predict(df)[0]
    return {"precio_predicho": round(precio, 2)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5000)
