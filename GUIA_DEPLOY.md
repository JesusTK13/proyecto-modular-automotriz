# Guía de Deploy - Sistema de Vehículos Usados

## Paso 1: Subir código a GitHub

### 1.1 Crear repositorio en GitHub.com
1. Ve a **github.com** e inicia sesión
2. Click en **"New"** (nuevo repositorio)
3. Nombre: `proyecto-modular-automotriz`
4. **NO** marques "Add a README"
5. Click **"Create repository"**

### 1.2 Configurar y subir código
```bash
# Dentro de la carpeta Modular
git remote set-url origin https://github.com/TU_USUARIO/proyecto-modular-automotriz.git
git push -u origin main
```

> ⚠️ **NOTA**: Si te pide contraseña, usa un **Personal Access Token** de GitHub (Settings → Developer settings → Personal access tokens)

---

## Paso 2: Deploy del Backend + ML Service en Railway

Railway nos permite deployar el backend y el ML service como dos servicios separados.

### 2.1 Crear cuenta en Railway
1. Ve a **railway.app**
2. Click en **"Login"** → usa tu cuenta de GitHub
3. ¡Listo! Ya tienes acceso gratuito

### 2.2 Deploy del Backend (Node.js)
1. En Railway, click **"New Project"**
2. Selecciona **"Deploy from GitHub repo"**
3. Autoriza a GitHub y selecciona el repositorio `proyecto-modular-automotriz`
4. Railway detectará que es Node.js automáticamente

**Configurar variables de entorno:**
1. Ve a la pestaña **"Variables"**
2. Agrega estas variables:
   ```
   PORT = 3001
   ML_SERVICE_URL = URL_DE_TU_ML_SERVICE (la pondremos después)
   FRONTEND_URL = URL_DE_TU_FRONTEND.vercel.app
   DATABASE_URL = postgresql://... (opcional, Railway agrega PostgreSQL automáticamente)
   ```
3. Click **"Deploy"**

### 2.3 Deploy del ML Service (Python)
1. Crea un **nuevo proyecto** en Railway
2. Nuevamente **"Deploy from GitHub repo"**
3. Selecciona el mismo repositorio
4. **Importante**: Railway necesita saber que es Python. Crea un archivo `Procfile` en la raíz del proyecto:

```bash
# En la raíz del proyecto (NO dentro de backend ni ml-service)
echo "web: cd ml-service && python main.py" > Procfile
git add Procfile
git commit -m "Add Procfile for ML service"
git push origin main
```

5. De vuelta en Railway, actualiza el proyecto del ML Service
6. Railway detectará Python automáticamente
7. Click **"Deploy"**

### 2.4 Obtener URLs de los servicios
Una vez deployados, Railway te dará URLs como:
- Backend: `https://proyecto-modular-automotriz.up.railway.app`
- ML Service: `https://ml-service-proyecto.up.railway.app`

**Configurar la conexión:**
1. Ve al proyecto del Backend en Railway
2. En **"Variables"**, actualiza:
   ```
   ML_SERVICE_URL = URL_DE_TU_ML_SERVICE
   FRONTEND_URL = URL_DE_TU_FRONTEND.vercel.app
   ```

---

## Paso 3: Deploy del Frontend en Vercel

### 3.1 Crear cuenta en Vercel
1. Ve a **vercel.com**
2. Click en **"Sign Up"** → usa tu cuenta de GitHub
3. ¡Listo!

### 3.2 Importar proyecto
1. En Vercel, click **"Add New..."** → **"Project"**
2. Selecciona **"Import Git Repository"**
3. Autoriza a GitHub y selecciona el repositorio
4. Vercel detectará React automáticamente

### 3.3 Configurar variable de entorno
1. Antes de hacer deploy, expande **"Environment Variables"**
2. Agrega:
   ```
   Name: REACT_APP_API_URL
   Value: URL_DE_TU_BACKEND_railway
   ```
   (ejemplo: `https://proyecto-modular-automotriz.up.railway.app`)

3. Click **"Deploy"**

### 3.4 Esperar deploy
Vercelcompilará el proyecto (puede tomar 2-3 minutos)
Al finalizar, te dará una URL como: `https://proyecto-modular-automotriz.vercel.app`

---

## Paso 4: Actualizar conexiones finales

Una vez que tengas todas las URLs:

### Backend (Railway)
Actualiza la variable:
```
FRONTEND_URL = https://tu-frontend.vercel.app
ML_SERVICE_URL = https://tu-ml-service.railway.app
```

### Frontend (Vercel)
Si necesitas cambiar la URL del backend:
1. Ve al proyecto en Vercel
2. Settings → Environment Variables
3. Actualiza `REACT_APP_API_URL`

---

## Paso 5: ¡Probar todo!

Abre tu URL de Vercel y prueba:
1. ✅ Agregar un vehículo
2. ✅ Ver la lista de vehículos
3. ✅ Predecir el precio de un vehículo
4. ✅ Actualizaciones en tiempo real (abre en otra pestaña)

---

## Solución de Problemas Comunes

### Error: "Cannot find module"
- Asegúrate de que todos los `npm install` están en los `package.json`
- Railway ejecuta `npm install` automáticamente

### Error: "Connection refused" en predicción
- Verifica que `ML_SERVICE_URL` esté configurado correctamente en Railway
- Asegúrate de que el ML Service esté corriendo

### Error: CORS en el navegador
- Verifica que `FRONTEND_URL` en Railway tenga el dominio completo (con https://)
- El backend ya tiene CORS configurado para permitir todos los orígenes

---

## Estructura Final de URLs
```
Frontend (Vercel):    https://proyecto-modular-automotriz.vercel.app
Backend (Railway):    https://proyecto-modular-automotriz.up.railway.app
ML Service (Railway): https://ml-service-proyecto.up.railway.app
```

¡Listo para presentar en CUCEI! 🚀
