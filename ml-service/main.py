from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import pandas as pd
import os
import traceback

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
        try:
            model = joblib.load(model_path)
            print("Modelo cargado exitosamente")
        except Exception as e:
            print(f"Error al cargar modelo: {e}")
            traceback.print_exc()
    return model

@app.post("/predecir")
async def predecir_precio(datos: DatosVehiculo):
    try:
        model = cargar_modelo()
        if model is None:
            raise HTTPException(status_code=500, detail="Modelo no entrenado. Ejecuta train.py primero.")
        
        print(f"Datos recibidos para predicción: {datos}")
        
        df = pd.DataFrame([{
            'marca': datos.marca,
            'modelo': datos.modelo,
            'anio': datos.anio,
            'kilometraje': datos.kilometraje,
            'tipo_combustible': datos.tipo_combustible,
            'transmision': datos.transmision
        }])
        
        print(f"DataFrame: {df}")
        
        precio = model.predict(df)[0]
        print(f"Precio predicho: {precio}")
        
        return {"precio_predicho": round(precio, 2)}
    except Exception as e:
        print(f"Error en predicción: {e}")
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5000)
