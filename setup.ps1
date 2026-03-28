# Snippet Safe Library - Quick Setup Script (PowerShell)
# This script sets up the entire MERN application

Write-Host ""
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "  Snippet Safe Library - Quick Setup" -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host ""

# Backend Setup
Write-Host "[STEP 1] Setting up Backend..." -ForegroundColor Yellow
Write-Host ""

if (-not (Test-Path "backend")) {
    Write-Host "ERROR: Backend folder not found!" -ForegroundColor Red
    exit 1
}

Set-Location backend

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Green
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install backend dependencies" -ForegroundColor Red
        exit 1
    }
    Write-Host "Backend dependencies installed ✓" -ForegroundColor Green
} else {
    Write-Host "Backend dependencies already installed ✓" -ForegroundColor Green
}

if (-not (Test-Path ".env")) {
    Write-Host "Creating .env file from template..." -ForegroundColor Green
    if (Test-Path ".env.example") {
        Copy-Item .env.example .env
        Write-Host ".env created ✓" -ForegroundColor Green
    } else {
        Write-Host "ERROR: .env.example not found!" -ForegroundColor Red
        exit 1
    }
}

Write-Host ""
Write-Host "IMPORTANT - Backend Setup Required:" -ForegroundColor Yellow
Write-Host "============================================" -ForegroundColor Yellow
Write-Host "1. Edit backend\.env file" -ForegroundColor White
Write-Host "2. Set MONGO_URI (MongoDB connection string)" -ForegroundColor White
Write-Host "3. Set JWT_SECRET (any random string)" -ForegroundColor White
Write-Host ""

Set-Location ..

# Frontend Setup
Write-Host "[STEP 2] Setting up Frontend..." -ForegroundColor Yellow
Write-Host ""

if (-not (Test-Path "frontend")) {
    Write-Host "ERROR: Frontend folder not found!" -ForegroundColor Red
    exit 1
}

Set-Location frontend

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Green
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install frontend dependencies" -ForegroundColor Red
        exit 1
    }
    Write-Host "Frontend dependencies installed ✓" -ForegroundColor Green
} else {
    Write-Host "Frontend dependencies already installed ✓" -ForegroundColor Green
}

if (-not (Test-Path ".env")) {
    Write-Host "Creating .env file from template..." -ForegroundColor Green
    if (Test-Path ".env.example") {
        Copy-Item .env.example .env
        Write-Host ".env created ✓" -ForegroundColor Green
    } else {
        Write-Host "Warning: .env.example not found" -ForegroundColor Yellow
    }
}

Set-Location ..

Write-Host ""
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "  Setup Complete! ✓" -ForegroundColor Green
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "===========" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. MongoDB Setup:" -ForegroundColor White
Write-Host "   - Ensure MongoDB is running" -ForegroundColor Gray
Write-Host "   - Or use MongoDB Atlas (cloud)" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Edit Configuration:" -ForegroundColor White
Write-Host "   - Backend: Edit backend\.env" -ForegroundColor Gray
Write-Host "     * Set MONGO_URI" -ForegroundColor Gray
Write-Host "     * Set JWT_SECRET" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Start the Application:" -ForegroundColor White
Write-Host "   - Open TWO PowerShell terminals" -ForegroundColor Gray
Write-Host ""
Write-Host "   Terminal 1 (Backend):" -ForegroundColor Gray
Write-Host "   $ cd backend" -ForegroundColor Cyan
Write-Host "   $ npm run dev" -ForegroundColor Cyan
Write-Host "   # Server will run on http://localhost:5000" -ForegroundColor Gray
Write-Host ""
Write-Host "   Terminal 2 (Frontend):" -ForegroundColor Gray
Write-Host "   $ cd frontend" -ForegroundColor Cyan
Write-Host "   $ npm run dev" -ForegroundColor Cyan
Write-Host "   # Server will run on http://localhost:3000" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Open Browser:" -ForegroundColor White
Write-Host "   - Go to http://localhost:3000" -ForegroundColor Gray
Write-Host "   - Register or login" -ForegroundColor Gray
Write-Host "   - Start creating snippets!" -ForegroundColor Gray
Write-Host ""
Write-Host "Documentation:" -ForegroundColor Yellow
Write-Host "===============" -ForegroundColor Yellow
Write-Host "- README.md - Overview and quick start" -ForegroundColor Gray
Write-Host "- IMPLEMENTATION_GUIDE.md - Detailed architecture" -ForegroundColor Gray
Write-Host "- backend/README.md - Backend API documentation" -ForegroundColor Gray
Write-Host "- frontend/README.md - Frontend component documentation" -ForegroundColor Gray
Write-Host ""
