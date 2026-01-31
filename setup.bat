@echo off
echo 🍽️  Food Ordering App - Setup Script
echo ====================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    exit /b 1
)

echo ✅ Node.js is installed
echo.

echo 📦 Setting up Backend...
cd backend

echo    Installing dependencies...
call npm install

echo    Setting up environment file...
if not exist .env (
    copy .env.example .env
    echo    ⚠️  Please edit backend\.env with your PostgreSQL credentials
    echo    Example: DATABASE_URL="postgresql://user:password@localhost:5432/food_ordering_db"
    pause
)

echo    Generating Prisma client...
call npm run prisma:generate

echo    Running database migrations...
call npm run prisma:migrate

echo    Seeding database with mock data...
call npm run prisma:seed

echo ✅ Backend setup complete!
echo.

echo 📦 Setting up Frontend...
cd ..\frontend

echo    Installing dependencies...
call npm install

echo    Setting up environment file...
if not exist .env.local (
    copy .env.local.example .env.local
)

echo ✅ Frontend setup complete!
echo.

echo 🎉 Setup Complete!
echo.
echo 📝 Demo Credentials:
echo    Admin:   admin@foodorder.com   / Password123!
echo    Manager: manager@foodorder.com / Password123!
echo    Member:  member@foodorder.com  / Password123!
echo.
echo 🚀 To start the application:
echo.
echo    Terminal 1 (Backend):
echo    cd backend
echo    npm run start:dev
echo    Backend: http://localhost:4000/graphql
echo.
echo    Terminal 2 (Frontend):
echo    cd frontend
echo    npm run dev
echo    Frontend: http://localhost:3000
echo.
pause
