# Food Ordering Application - Full Stack

A comprehensive role-based food ordering web application built with modern technologies.

## 🎯 Features

### Role-Based Access Control (RBAC)

| Feature | Admin | Manager | Member |
|---------|-------|---------|--------|
| View restaurants & menu items | ✅ | ✅ | ✅ |
| Create an order (add food items) | ✅ | ✅ | ✅ |
| Checkout & pay | ✅ | ✅ | ❌ |
| Cancel an order | ✅ | ✅ | ❌ |
| Add / Modify payment methods | ✅ | ❌ | ❌ |

### Relational Access Control (Re-BAC)
- Geographic restriction: Only users from India can access the system
- Enforced at both authentication and API levels

## 🛠️ Tech Stack

### Backend
- **NestJS** - Progressive Node.js framework
- **GraphQL** - API query language with Apollo Server
- **Prisma** - Modern ORM for PostgreSQL
- **PostgreSQL** - Relational database
- **JWT** - Authentication and authorization
- **bcrypt** - Password hashing

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Apollo Client** - GraphQL client
- **React Hot Toast** - Elegant notifications

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL 14+
- Git

### 1. Clone the Repository
```bash
cd food-ordering-app
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env

# Edit .env with your PostgreSQL credentials
# DATABASE_URL="postgresql://user:password@localhost:5432/food_ordering_db?schema=public"
# JWT_SECRET="your-super-secret-jwt-key"

# Generate Prisma client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Seed the database with mock data
npm run prisma:seed

# Start the development server
npm run start:dev
```

Backend will run on: http://localhost:4000/graphql

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Setup environment variables
cp .env.local.example .env.local

# Edit .env.local if needed (default is correct)
# NEXT_PUBLIC_GRAPHQL_URL=http://localhost:4000/graphql

# Start the development server
npm run dev
```

Frontend will run on: http://localhost:3000

## 🔐 Demo Credentials

### Admin User
- Email: `admin@foodorder.com`
- Password: `Password123!`
- Access: Full system access

### Manager User
- Email: `manager@foodorder.com`
- Password: `Password123!`
- Access: Can order and checkout

### Member User
- Email: `member@foodorder.com`
- Password: `Password123!`
- Access: View only, cannot checkout

## 📱 Application Flow

### 1. Authentication
- Users register with email, password, name, phone, and role
- Country is automatically set to "India" (Re-BAC enforcement)
- JWT token issued upon successful login
- Token stored in localStorage for persistence

### 2. Browse Restaurants
- All authenticated users can view restaurants
- Filter by city or search by name
- View ratings, address, and contact information

### 3. View Menu & Add to Cart
- Browse restaurant menu items by category
- View item details (price, description, vegetarian status)
- Add items to cart (quantity management)
- Cart persists for single restaurant at a time

### 4. Checkout (Admin & Manager Only)
- Enter delivery address
- Add optional notes
- Review order summary
- Place order with automatic order number generation

### 5. Order Management
- View order history
- Track order status (Pending, Confirmed, Preparing, Ready, Delivered)
- Cancel orders (Admin & Manager only, before delivery)

### 6. Payment Methods (Admin Only)
- Add multiple payment methods (Credit/Debit cards, UPI, Net Banking, COD)
- Set default payment method
- Secure storage (only last 4 card digits stored)
- Delete payment methods

## 🗄️ Database Schema

### Key Models
- **User** - User accounts with roles
- **Restaurant** - Restaurant information
- **MenuItem** - Food items with prices and categories
- **Order** - Customer orders with status tracking
- **OrderItem** - Individual items in an order
- **PaymentMethod** - User payment methods

## 🔒 Security Features

1. **JWT Authentication** - Secure token-based auth
2. **Password Hashing** - bcrypt with salt rounds
3. **Role Guards** - GraphQL resolvers protected by role checks
4. **Geographic Restrictions** - India-only access (Re-BAC)
5. **Input Validation** - class-validator for all inputs
6. **Secure Card Storage** - Only last 4 digits stored

## 🚀 GraphQL API

Access GraphQL Playground: http://localhost:4000/graphql

### Sample Queries

```graphql
# Get all restaurants
query {
  restaurants {
    id
    name
    rating
    city
  }
}

# Get restaurant with menu
query {
  restaurant(id: "restaurant-id") {
    id
    name
    menuItems {
      id
      name
      price
      category
    }
  }
}

# Get my orders
query {
  orders {
    id
    orderNumber
    status
    totalAmount
  }
}
```

### Sample Mutations

```graphql
# Login
mutation {
  login(input: {
    email: "admin@foodorder.com"
    password: "Password123!"
  }) {
    token
    user {
      id
      name
      role
    }
  }
}

# Create Order
mutation {
  createOrder(input: {
    restaurantId: "restaurant-id"
    items: [
      { menuItemId: "item-id-1", quantity: 2 }
      { menuItemId: "item-id-2", quantity: 1 }
    ]
    deliveryAddress: "123 Main St, Mumbai"
  }) {
    id
    orderNumber
    totalAmount
  }
}

# Cancel Order
mutation {
  cancelOrder(input: {
    orderId: "order-id"
  }) {
    id
    status
  }
}
```

## 📁 Project Structure

```
food-ordering-app/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma       # Database schema
│   │   └── seed.ts             # Seed data script
│   ├── src/
│   │   ├── auth/               # Authentication module
│   │   ├── users/              # Users module
│   │   ├── restaurants/        # Restaurants module
│   │   ├── menu-items/         # Menu items module
│   │   ├── orders/             # Orders module
│   │   ├── payment-methods/    # Payment methods module
│   │   └── prisma/             # Prisma service
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── app/                # Next.js app router pages
    │   │   ├── restaurants/    # Restaurant pages
    │   │   ├── orders/         # Orders page
    │   │   ├── payment-methods/# Payment methods page
    │   │   ├── login/          # Login page
    │   │   └── register/       # Register page
    │   ├── components/         # React components
    │   ├── contexts/           # React contexts (Auth, Cart)
    │   ├── graphql/            # GraphQL queries/mutations
    │   └── styles/             # Global styles
    └── package.json
```

## 🧪 Testing the Application

### Test Scenario 1: Admin Flow
1. Login as admin
2. Browse restaurants
3. Add items to cart
4. Checkout and place order
5. View orders and cancel if needed
6. Manage payment methods

### Test Scenario 2: Manager Flow
1. Login as manager
2. Browse restaurants
3. Add items to cart
4. Checkout and place order
5. View and cancel orders
6. Cannot access payment methods

### Test Scenario 3: Member Flow
1. Login as member
2. Browse restaurants
3. Add items to cart
4. Cannot checkout (button disabled)
5. View orders (read-only)
6. Cannot cancel orders or manage payments

## 🎨 UI Features

- **Responsive Design** - Mobile, tablet, and desktop optimized
- **Dark/Light Theme** - Tailwind CSS utilities
- **Toast Notifications** - Real-time feedback
- **Loading States** - Skeleton loaders and spinners
- **Error Handling** - User-friendly error messages
- **Badge System** - Role badges, order status badges
- **Image Optimization** - Next.js Image component

## 📝 Mock Data

The seed script creates:
- 3 users (Admin, Manager, Member)
- 3 restaurants across different cities in India
- 15+ menu items with various categories
- Sample images from Unsplash

## 🔧 Development Commands

### Backend
```bash
npm run start:dev      # Start dev server
npm run build          # Build for production
npm run prisma:studio  # Open Prisma Studio (DB GUI)
npm run prisma:migrate # Run migrations
```

### Frontend
```bash
npm run dev           # Start dev server
npm run build         # Build for production
npm run start         # Start production server
npm run lint          # Run ESLint
```

## 🚢 Production Deployment

### Backend Deployment (Recommended: Railway, Render, Heroku)
1. Set environment variables
2. Run migrations: `npx prisma migrate deploy`
3. Start server: `npm run start:prod`

### Frontend Deployment (Recommended: Vercel, Netlify)
1. Set `NEXT_PUBLIC_GRAPHQL_URL` to your backend URL
2. Build: `npm run build`
3. Deploy build output

## 📄 License

MIT License - Feel free to use this project for learning or commercial purposes.

## 👨‍💻 Author

Built with ❤️ using NestJS, Next.js, and Prisma

---

**Note**: This is a demonstration project. For production use, implement additional security measures, comprehensive testing, and proper error handling.
