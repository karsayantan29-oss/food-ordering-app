# 🍽️ Food Ordering App - Quick Start Guide

## Prerequisites
- Node.js 18+ ([Download](https://nodejs.org/))
- PostgreSQL 14+ ([Download](https://www.postgresql.org/download/))
- Git (optional)

## Quick Setup

### 1. Extract the ZIP file
Extract `food-ordering-app.zip` to your desired location.

### 2. Setup PostgreSQL Database
Create a new PostgreSQL database:
```sql
CREATE DATABASE food_ordering_db;
```

### 3. Run Setup Script

**For macOS/Linux:**
```bash
chmod +x setup.sh
./setup.sh
```

**For Windows:**
```cmd
setup.bat
```

### 4. Configure Backend Environment

Edit `backend/.env` file with your PostgreSQL credentials:
```env
DATABASE_URL="postgresql://your_username:your_password@localhost:5432/food_ordering_db?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
```

### 5. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
```
Backend GraphQL Playground: http://localhost:4000/graphql

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend Application: http://localhost:3000

## Demo Login Credentials

| Role    | Email                     | Password      |
|---------|---------------------------|---------------|
| Admin   | admin@foodorder.com       | Password123!  |
| Manager | manager@foodorder.com     | Password123!  |
| Member  | member@foodorder.com      | Password123!  |

## Features by Role

### Admin (Full Access)
✅ View restaurants & menu items
✅ Create orders & add items to cart
✅ Checkout & place orders
✅ Cancel orders
✅ Add/modify/delete payment methods

### Manager
✅ View restaurants & menu items
✅ Create orders & add items to cart
✅ Checkout & place orders
✅ Cancel orders
❌ Cannot manage payment methods

### Member (View Only)
✅ View restaurants & menu items
✅ Add items to cart
❌ Cannot checkout
❌ Cannot cancel orders
❌ Cannot manage payment methods

## Project Structure

```
food-ordering-app/
├── backend/           # NestJS GraphQL API
│   ├── prisma/       # Database schema & seeds
│   └── src/          # Source code
├── frontend/         # Next.js React App
│   └── src/          # Source code
├── README.md         # Full documentation
├── QUICKSTART.md     # This file
├── setup.sh          # Setup script (Unix)
└── setup.bat         # Setup script (Windows)
```

## Troubleshooting

### Backend won't start
- Check PostgreSQL is running: `pg_isready`
- Verify DATABASE_URL in backend/.env
- Run migrations: `cd backend && npm run prisma:migrate`

### Frontend won't connect to backend
- Ensure backend is running on port 4000
- Check NEXT_PUBLIC_GRAPHQL_URL in frontend/.env.local

### Database errors
- Drop and recreate database
- Run: `npm run prisma:migrate` and `npm run prisma:seed`

### Port already in use
- Backend (4000): Change PORT in backend/.env
- Frontend (3000): Run with `npm run dev -- -p 3001`

## Additional Commands

### View Database in GUI
```bash
cd backend
npm run prisma:studio
```
Opens Prisma Studio on http://localhost:5555

### Reset Database
```bash
cd backend
npx prisma migrate reset
npm run prisma:seed
```

### Build for Production
```bash
# Backend
cd backend
npm run build
npm run start:prod

# Frontend
cd frontend
npm run build
npm start
```

## Support

For detailed documentation, see `README.md`

For issues or questions:
- Check the troubleshooting section
- Review the backend logs
- Inspect browser console for frontend errors

---

**Happy Coding! 🚀**
