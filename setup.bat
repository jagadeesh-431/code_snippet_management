@echo off
REM Snippet Safe Library - Quick Setup Script
REM This script sets up the entire MERN application

echo.
echo ===============================================
echo  Snippet Safe Library - Quick Setup
echo ===============================================
echo.

REM Backend Setup
echo [STEP 1] Setting up Backend...
echo.

if not exist backend (
  echo ERROR: Backend folder not found!
  exit /b 1
)

cd backend

if not exist node_modules (
  echo Installing backend dependencies...
  call npm install
  if %errorlevel% neq 0 (
    echo ERROR: Failed to install backend dependencies
    exit /b 1
  )
  echo Backend dependencies installed ✓
) else (
  echo Backend dependencies already installed ✓
)

if not exist .env (
  echo Creating .env file from template...
  if exist .env.example (
    copy .env.example .env
    echo.env created ✓
  ) else (
    echo ERROR: .env.example not found!
    exit /b 1
  )
)

echo.
echo IMPORTANT - Backend Setup Required:
echo ============================================
echo 1. Edit backend\.env file
echo 2. Set MONGO_URI (MongoDB connection string)
echo 3. Set JWT_SECRET (any random string)
echo.

cd ..

REM Frontend Setup
echo [STEP 2] Setting up Frontend...
echo.

if not exist frontend (
  echo ERROR: Frontend folder not found!
  exit /b 1
)

cd frontend

if not exist node_modules (
  echo Installing frontend dependencies...
  call npm install
  if %errorlevel% neq 0 (
    echo ERROR: Failed to install frontend dependencies
    exit /b 1
  )
  echo Frontend dependencies installed ✓
) else (
  echo Frontend dependencies already installed ✓
)

if not exist .env (
  echo Creating .env file from template...
  if exist .env.example (
    copy .env.example .env
    echo .env created ✓
  ) else (
    echo Warning: .env.example not found
  )
)

cd ..

echo.
echo ===============================================
echo  Setup Complete! ✓
echo ===============================================
echo.
echo Next Steps:
echo ===========
echo.
echo 1. MongoDB Setup:
echo    - Ensure MongoDB is running
echo    - Or use MongoDB Atlas (cloud)
echo.
echo 2. Edit Configuration:
echo    - Backend: Edit backend\.env
echo      * Set MONGO_URI
echo      * Set JWT_SECRET
echo.
echo 3. Start the Application:
echo    - Open TWO terminals
echo.
echo    Terminal 1 (Backend):
echo    $ cd backend
echo    $ npm run dev
echo    # Server will run on http://localhost:5000
echo.
echo    Terminal 2 (Frontend):
echo    $ cd frontend
echo    $ npm run dev
echo    # Server will run on http://localhost:3000
echo.
echo 4. Open Browser:
echo    - Go to http://localhost:3000
echo    - Register or login
echo    - Start creating snippets!
echo.
echo Documentation:
echo ===============
echo - README.md - Overview and quick start
echo - IMPLEMENTATION_GUIDE.md - Detailed architecture
echo - backend/README.md - Backend API documentation
echo - frontend/README.md - Frontend component documentation
echo.
pause
