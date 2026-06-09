import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
import joblib
import os

data = pd.read_csv(os.path.join(os.path.dirname(__file__), 'datos_muestra.csv'))

X = data.drop('precio', axis=1)
y = data['precio']

categorical_features = ['marca', 'modelo', 'tipo_combustible', 'transmision']
numerical_features = ['anio', 'kilometraje']

preprocessor = ColumnTransformer(
    transformers=[
        ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_features),
        ('num', 'passthrough', numerical_features)
    ])

model = Pipeline(steps=[
    ('preprocessor', preprocessor),
    ('regressor', RandomForestRegressor(n_estimators=100, random_state=42))
])

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model.fit(X_train, y_train)

joblib.dump(model, os.path.join(os.path.dirname(__file__), 'modelo_precios.pkl'))
print("Modelo entrenado y guardado exitosamente!")
print(f"Score del modelo en test: {model.score(X_test, y_test):.4f}")
