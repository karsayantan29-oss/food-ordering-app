#!/bin/bash

echo "🍽️  Food Ordering App - Setup Script"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null
then
    echo "⚠️  PostgreSQL is not installed. Please install PostgreSQL 14+ first."
    echo "   - macOS: brew install postgresql@14"
    echo "   - Ubuntu: sudo apt-get install postgresql-14"
    echo "   - Windows: Download from https://www.postgresql.org/download/"
    exit 1
fi

echo "✅ PostgreSQL is installed"
echo ""

# Setup Backend
echo "📦 Setting up Backend..."
cd backend

echo "   Installing dependencies..."
npm install

echo "   Setting up environment file..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "   ⚠️  Please edit backend/.env with your PostgreSQL credentials"
    echo "   Example: DATABASE_URL='postgresql://user:password@localhost:5432/food_ordering_db'"
    read -p "   Press enter once you've configured .env file..."
fi

echo "   Generating Prisma client..."
npm run prisma:generate

echo "   Running database migrations..."
npm run prisma:migrate

echo "   Seeding database with mock data..."
npm run prisma:seed

echo "✅ Backend setup complete!"
echo ""

# Setup Frontend
echo "📦 Setting up Frontend..."
cd ../frontend

echo "   Installing dependencies..."
npm install

echo "   Setting up environment file..."
if [ ! -f .env.local ]; then
    cp .env.local.example .env.local
fi

echo "✅ Frontend setup complete!"
echo ""

# Final instructions
echo "🎉 Setup Complete!"
echo ""
echo "📝 Demo Credentials:"
echo "   Admin:   admin@foodorder.com   / Password123!"
echo "   Manager: manager@foodorder.com / Password123!"
echo "   Member:  member@foodorder.com  / Password123!"
echo ""
echo "🚀 To start the application:"
echo ""
echo "   Terminal 1 (Backend):"
echo "   $ cd backend"
echo "   $ npm run start:dev"
echo "   Backend: http://localhost:4000/graphql"
echo ""
echo "   Terminal 2 (Frontend):"
echo "   $ cd frontend"
echo "   $ npm run dev"
echo "   Frontend: http://localhost:3000"
echo ""
