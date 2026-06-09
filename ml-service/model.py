import joblib
import pandas as pd
import os
from app.schemas import PrediccionPrecio

model_path = os.path.join(os.path.dirname(__file__), 'modelo_precios.pkl')
model = None

def cargar_modelo():
    global model
    if model is None:
        model = joblib.load(model_path)
    return model

def predecir_precio_vehiculo(datos: PrediccionPrecio):
    cargar_modelo()
    df = pd.DataFrame([{
        'marca': datos.marca,
        'modelo': datos.modelo,
        'anio': datos.anio,
        'kilometraje': datos.kilometraje,
        'tipo_combustible': datos.tipo_combustible,
        'transmision': datos.transmision
    }])
    precio = model.predict(df)[0]
    return round(precio, 2)
