@echo off
echo ========================================
echo   CLIPPING PLATFORM - INSTALACION
echo ========================================
echo.

echo [1/4] Instalando dependencias del proyecto raiz...
call npm install
echo.

echo [2/4] Instalando dependencias del backend...
cd backend
call npm install
cd ..
echo.

echo [3/4] Instalando dependencias del frontend...
cd frontend
call npm install
cd ..
echo.

echo [4/4] Configurando variables de entorno...
if not exist backend\.env (
    copy backend\.env.example backend\.env
    echo Archivo .env creado en backend. Por favor, configura tu GEMINI_API_KEY.
) else (
    echo Archivo .env ya existe en backend.
)
echo.

echo ========================================
echo   INSTALACION COMPLETADA
echo ========================================
echo.
echo IMPORTANTE: 
echo 1. Asegurate de tener MongoDB instalado y corriendo
echo 2. Asegurate de tener FFmpeg instalado en tu sistema
echo 3. Configura tu GEMINI_API_KEY en backend\.env
echo.
echo Para iniciar la aplicacion:
echo   npm run dev
echo.
pause
