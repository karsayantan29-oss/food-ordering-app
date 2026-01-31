# Food Ordering Application - Technical Architecture

## System Overview

The Food Ordering Application is a full-stack web application implementing **Role-Based Access Control (RBAC)** and **Relational Access Control (Re-BAC)** for a food delivery platform restricted to India.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        Client Layer                              │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │          Next.js 14 (React + TypeScript)                   │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │ │
│  │  │  Pages   │  │Components│  │ Contexts │  │  Styles  │  │ │
│  │  │ (Routes) │  │   (UI)   │  │(Auth/Cart)│  │Tailwind │  │ │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │ │
│  │                                                            │ │
│  │  Apollo Client (GraphQL State Management)                 │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              ↕ HTTPS/GraphQL
┌─────────────────────────────────────────────────────────────────┐
│                       API Gateway Layer                          │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │          NestJS + Apollo Server (GraphQL)                  │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │ │
│  │  │   Auth   │  │  Guards  │  │Resolvers │  │Services  │  │ │
│  │  │   JWT    │  │RBAC/ReBAC│  │(GraphQL) │  │(Business)│  │ │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              ↕ Prisma ORM
┌─────────────────────────────────────────────────────────────────┐
│                      Data Layer                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                   PostgreSQL Database                       │ │
│  │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐  │ │
│  │  │ Users  │ │Restaur │ │MenuItem│ │ Orders │ │Payment │  │ │
│  │  │        │ │  ants  │ │        │ │        │ │Methods │  │ │
│  │  └────────┘ └────────┘ └────────┘ └────────┘ └────────┘  │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## Technology Stack Details

### Frontend Stack
```
Next.js 14.1.0
├── React 18.2.0 (UI Library)
├── TypeScript 5.3.3 (Type Safety)
├── Apollo Client 3.8.10 (GraphQL Client)
├── Tailwind CSS 3.4.1 (Styling)
├── React Hot Toast 2.4.1 (Notifications)
└── Heroicons 2.1.1 (Icons)
```

### Backend Stack
```
NestJS 10.3.0
├── Apollo Server Express 3.13.0 (GraphQL Server)
├── Prisma 5.8.1 (ORM)
├── @prisma/client 5.8.1 (Database Client)
├── Passport JWT 4.0.1 (Authentication)
├── bcrypt 5.1.1 (Password Hashing)
├── class-validator 0.14.1 (Input Validation)
└── class-transformer 0.5.1 (Data Transformation)
```

### Database
```
PostgreSQL 14+
└── Prisma Schema (Type-safe Database Access)
```

## Security Architecture

### 1. Authentication Flow
```
User Login Request
    ↓
Validate Credentials (bcrypt)
    ↓
Check Country = India (Re-BAC)
    ↓
Generate JWT Token
    ↓
Return Token + User Data
    ↓
Store Token in localStorage
    ↓
Include Token in GraphQL Headers
```

### 2. Authorization Flow (RBAC)
```
GraphQL Request
    ↓
Extract JWT from Header
    ↓
Validate Token Signature
    ↓
Decode User Info (ID, Email, Role)
    ↓
Check Re-BAC (Country = India)
    ↓
Execute Resolver with @Roles Guard
    ↓
Check User Role Permissions
    ↓
Allow/Deny Access
```

### 3. Role Permission Matrix

| Resource              | Admin | Manager | Member |
|-----------------------|-------|---------|--------|
| **Authentication**    |       |         |        |
| Register              | ✅    | ✅      | ✅     |
| Login                 | ✅    | ✅      | ✅     |
| **Restaurants**       |       |         |        |
| View List             | ✅    | ✅      | ✅     |
| View Details          | ✅    | ✅      | ✅     |
| Search                | ✅    | ✅      | ✅     |
| **Menu Items**        |       |         |        |
| View                  | ✅    | ✅      | ✅     |
| Filter by Category    | ✅    | ✅      | ✅     |
| **Cart**              |       |         |        |
| Add Items             | ✅    | ✅      | ✅     |
| Update Quantity       | ✅    | ✅      | ✅     |
| Remove Items          | ✅    | ✅      | ✅     |
| **Orders**            |       |         |        |
| Create Order          | ✅    | ✅      | ❌     |
| View Own Orders       | ✅    | ✅      | ✅     |
| View All Orders       | ✅    | ❌      | ❌     |
| Cancel Order          | ✅    | ✅      | ❌     |
| **Payment Methods**   |       |         |        |
| Add Payment Method    | ✅    | ❌      | ❌     |
| Update Payment Method | ✅    | ❌      | ❌     |
| Delete Payment Method | ✅    | ❌      | ❌     |
| View Payment Methods  | ✅    | ❌      | ❌     |

## Database Schema

### Entity Relationship Diagram
```
┌─────────────┐
│    User     │
│─────────────│
│ id (PK)     │────┐
│ email       │    │
│ password    │    │
│ name        │    │
│ role (ENUM) │    │
│ country     │    │
│ phone       │    │
└─────────────┘    │
                   │ 1:N
                   │
    ┌──────────────┴──────────────┐
    │                             │
    ↓                             ↓
┌─────────────┐           ┌─────────────────┐
│PaymentMethod│           │     Order       │
│─────────────│           │─────────────────│
│ id (PK)     │           │ id (PK)         │
│ userId (FK) │           │ userId (FK)     │──┐
│ type (ENUM) │           │ restaurantId(FK)│  │
│ cardNumber  │           │ orderNumber     │  │
│ cardHolder  │           │ status (ENUM)   │  │
│ expiryMonth │           │ totalAmount     │  │
│ expiryYear  │           │ deliveryAddress │  │
│ upiId       │           │ notes           │  │
│ isDefault   │           └─────────────────┘  │
└─────────────┘                    │            │
                                   │ 1:N        │ N:1
                                   ↓            ↓
┌─────────────┐           ┌─────────────────┐  │
│ Restaurant  │           │   OrderItem     │  │
│─────────────│           │─────────────────│  │
│ id (PK)     │──┐        │ id (PK)         │  │
│ name        │  │        │ orderId (FK)    │──┘
│ description │  │        │ menuItemId (FK) │──┐
│ address     │  │        │ quantity        │  │
│ city        │  │        │ price           │  │
│ state       │  │        └─────────────────┘  │
│ country     │  │                              │
│ pincode     │  │                              │
│ phone       │  │                              │
│ imageUrl    │  │ 1:N                         │ N:1
│ rating      │  │                              │
│ isActive    │  └──────────────┐               │
└─────────────┘                 │               │
                                ↓               │
                        ┌─────────────┐         │
                        │  MenuItem   │         │
                        │─────────────│         │
                        │ id (PK)     │─────────┘
                        │restaurant(FK)│
                        │ name        │
                        │ description │
                        │ price       │
                        │ category    │
                        │ imageUrl    │
                        │isVegetarian │
                        │ isAvailable │
                        └─────────────┘
```

### Key Constraints & Indexes

**Users Table:**
- UNIQUE: email
- INDEX: email, role
- DEFAULT: country = 'India'

**Restaurants Table:**
- INDEX: city, country, isActive
- DEFAULT: country = 'India', isActive = true

**MenuItems Table:**
- INDEX: restaurantId, category, isAvailable
- CASCADE DELETE: on restaurant deletion

**Orders Table:**
- UNIQUE: orderNumber
- INDEX: userId, restaurantId, status, orderNumber

**OrderItems Table:**
- INDEX: orderId, menuItemId
- CASCADE DELETE: on order deletion

**PaymentMethods Table:**
- INDEX: userId, isDefault
- CASCADE DELETE: on user deletion

## API Design

### GraphQL Schema Structure

```graphql
# Types
type User {
  id: ID!
  email: String!
  name: String!
  role: Role!
  country: String!
  phone: String
  createdAt: DateTime!
  updatedAt: DateTime!
}

type Restaurant {
  id: ID!
  name: String!
  description: String
  address: String!
  city: String!
  state: String!
  country: String!
  rating: Float!
  imageUrl: String
  menuItems: [MenuItem!]
}

type MenuItem {
  id: ID!
  name: String!
  description: String
  price: Float!
  category: String!
  imageUrl: String
  isVegetarian: Boolean!
  isAvailable: Boolean!
  restaurant: Restaurant
}

type Order {
  id: ID!
  orderNumber: String!
  status: OrderStatus!
  totalAmount: Float!
  deliveryAddress: String!
  notes: String
  restaurant: Restaurant!
  orderItems: [OrderItem!]!
  createdAt: DateTime!
}

type OrderItem {
  id: ID!
  quantity: Int!
  price: Float!
  menuItem: MenuItem!
}

type PaymentMethod {
  id: ID!
  type: PaymentMethodType!
  cardNumber: String
  cardHolder: String
  upiId: String
  isDefault: Boolean!
}

# Enums
enum Role {
  ADMIN
  MANAGER
  MEMBER
}

enum OrderStatus {
  PENDING
  CONFIRMED
  PREPARING
  READY
  DELIVERED
  CANCELLED
}

enum PaymentMethodType {
  CREDIT_CARD
  DEBIT_CARD
  UPI
  NET_BANKING
  CASH_ON_DELIVERY
}

# Queries
type Query {
  me: User!
  users: [User!]! @roles(roles: [ADMIN])
  restaurants(city: String): [Restaurant!]!
  restaurant(id: ID!): Restaurant!
  menuItems(restaurantId: ID, category: String): [MenuItem!]!
  orders: [Order!]!
  order(id: ID!): Order!
  paymentMethods: [PaymentMethod!]! @roles(roles: [ADMIN])
}

# Mutations
type Mutation {
  register(input: RegisterInput!): AuthPayload!
  login(input: LoginInput!): AuthPayload!
  createOrder(input: CreateOrderInput!): Order! @roles(roles: [ADMIN, MANAGER])
  cancelOrder(input: CancelOrderInput!): Order! @roles(roles: [ADMIN, MANAGER])
  createPaymentMethod(input: CreatePaymentMethodInput!): PaymentMethod! @roles(roles: [ADMIN])
  updatePaymentMethod(id: ID!, input: UpdatePaymentMethodInput!): PaymentMethod! @roles(roles: [ADMIN])
  deletePaymentMethod(id: ID!): PaymentMethod! @roles(roles: [ADMIN])
}
```

## Component Architecture (Frontend)

### Page Components
```
src/app/
├── layout.tsx                 # Root layout with providers
├── page.tsx                   # Landing page
├── login/page.tsx             # Login page
├── register/page.tsx          # Register page
├── restaurants/
│   ├── page.tsx              # Restaurant list
│   └── [id]/page.tsx         # Restaurant detail + menu
├── orders/page.tsx            # Order history
└── payment-methods/page.tsx   # Payment management (Admin only)
```

### Reusable Components
```
src/components/
├── Navbar.tsx                 # Navigation with role badges
├── ProtectedRoute.tsx         # Auth guard HOC
├── RestaurantCard.tsx         # Restaurant grid item
├── MenuItemCard.tsx           # Menu item display
├── Cart.tsx                   # Shopping cart + checkout
└── OrderCard.tsx              # Order display with actions
```

### Context Providers
```
src/contexts/
├── AuthContext.tsx            # User auth state + JWT management
└── CartContext.tsx            # Shopping cart state
```

## Data Flow Examples

### Example 1: User Login
```
1. User enters credentials on /login
2. Frontend sends LOGIN_MUTATION to GraphQL API
3. Backend validates email & password (bcrypt)
4. Backend checks country = 'India' (Re-BAC)
5. Backend generates JWT with userId, email, role
6. Backend returns { token, user }
7. Frontend stores token in localStorage
8. Frontend updates AuthContext
9. Frontend redirects to /restaurants
10. All subsequent requests include JWT in Authorization header
```

### Example 2: Creating an Order (Manager Role)
```
1. User adds items to cart (CartContext)
2. User clicks "Checkout" (role check: ✅ Manager can checkout)
3. User enters delivery address
4. Frontend sends CREATE_ORDER_MUTATION
5. Backend GqlAuthGuard validates JWT
6. Backend RolesGuard checks @Roles(['ADMIN', 'MANAGER'])
7. Backend validates user role (✅ MANAGER)
8. Backend validates menu items exist and available
9. Backend calculates total amount
10. Backend creates Order + OrderItems in transaction
11. Backend returns order with generated orderNumber
12. Frontend clears cart
13. Frontend redirects to /orders
```

### Example 3: Adding Payment Method (Member Role - Denied)
```
1. Member user navigates to /payment-methods
2. Frontend checks user.role (MEMBER)
3. ProtectedRoute allows access (authenticated)
4. User clicks "Add Payment Method"
5. User fills form and submits
6. Frontend sends CREATE_PAYMENT_METHOD_MUTATION
7. Backend GqlAuthGuard validates JWT
8. Backend RolesGuard checks @Roles(['ADMIN'])
9. Backend validates user role (❌ MEMBER ≠ ADMIN)
10. Backend throws ForbiddenException
11. Frontend displays error toast
```

## Performance Optimizations

### Frontend
1. **Next.js Image Optimization**: Automatic image resizing and lazy loading
2. **Apollo Client Caching**: In-memory cache for GraphQL queries
3. **Code Splitting**: Automatic route-based code splitting
4. **React Context**: Efficient state management without props drilling

### Backend
1. **Prisma Query Optimization**: Efficient SQL generation
2. **Database Indexing**: Indexes on frequently queried fields
3. **JWT Stateless Auth**: No database lookup for authentication
4. **GraphQL Field Resolvers**: Only fetch requested fields

### Database
1. **Composite Indexes**: Multi-column indexes for complex queries
2. **Foreign Key Constraints**: Maintain referential integrity
3. **Cascade Deletes**: Automatic cleanup of related records
4. **Connection Pooling**: Reuse database connections

## Security Measures

### 1. Authentication Security
- **Password Hashing**: bcrypt with 10 salt rounds
- **JWT Secret**: Environment variable (rotate in production)
- **Token Expiration**: 7 days (configurable)
- **HTTPS Only**: Cookies/headers over secure connection

### 2. Authorization Security
- **Role-Based Guards**: Decorator-based role checks
- **Country Verification**: Re-BAC at login and every request
- **Owner Verification**: Users can only access their own data
- **Admin Segregation**: Sensitive operations require ADMIN role

### 3. Input Validation
- **class-validator**: Automatic DTO validation
- **GraphQL Type System**: Strong typing enforced
- **SQL Injection Prevention**: Prisma parameterized queries
- **XSS Prevention**: React automatic escaping

### 4. Data Protection
- **Partial Card Numbers**: Only last 4 digits stored
- **Password Never Returned**: Excluded from queries
- **Secure Password Reset**: Token-based (not implemented)
- **CORS Configuration**: Whitelist allowed origins

## Deployment Architecture

### Recommended Infrastructure
```
┌─────────────────────────────────────────┐
│         CDN (Vercel Edge Network)       │
│              (Static Assets)             │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│     Frontend (Vercel / Netlify)         │
│        Next.js Production Build          │
└────────────────┬────────────────────────┘
                 │ HTTPS
┌────────────────▼────────────────────────┐
│    Backend (Railway / Render / Heroku)  │
│       NestJS + Apollo GraphQL            │
└────────────────┬────────────────────────┘
                 │ SSL Connection
┌────────────────▼────────────────────────┐
│   Database (Railway / Supabase / AWS)   │
│          PostgreSQL 14+                  │
└─────────────────────────────────────────┘
```

### Environment Variables

**Backend (.env):**
```
DATABASE_URL=postgresql://...
JWT_SECRET=xxx
JWT_EXPIRATION=7d
PORT=4000
NODE_ENV=production
```

**Frontend (.env.local):**
```
NEXT_PUBLIC_GRAPHQL_URL=https://api.yourdomain.com/graphql
```

## Testing Strategy (Not Implemented - Recommendations)

### Unit Tests
- Service layer business logic
- Utility functions
- Input validation DTOs

### Integration Tests
- GraphQL resolvers
- Database operations
- Authentication flow

### E2E Tests
- User registration & login
- Order creation flow
- Payment method management
- Role-based access enforcement

## Future Enhancements

### High Priority
1. **Real-time Order Tracking**: WebSocket subscriptions
2. **Email Notifications**: Order confirmations
3. **Payment Gateway Integration**: Razorpay/Stripe
4. **Image Upload**: Restaurant & menu item photos
5. **Search & Filters**: Advanced restaurant search

### Medium Priority
6. **Reviews & Ratings**: User feedback system
7. **Favorites**: Save favorite restaurants
8. **Order History Export**: PDF/CSV download
9. **Multi-language Support**: i18n
10. **Dark Mode**: Theme toggle

### Low Priority
11. **Social Login**: OAuth integration
12. **Loyalty Program**: Points & rewards
13. **Referral System**: Invite friends
14. **Admin Dashboard**: Analytics & reports
15. **Mobile App**: React Native version

## Conclusion

This architecture provides:
- ✅ **Scalable**: Modular design, horizontal scaling
- ✅ **Secure**: Multi-layer security (auth, validation, RBAC)
- ✅ **Maintainable**: Clean architecture, type safety
- ✅ **Performant**: Optimized queries, caching, indexing
- ✅ **Extensible**: Easy to add new features and roles

The system is production-ready with additional hardening (rate limiting, logging, monitoring, backups).
