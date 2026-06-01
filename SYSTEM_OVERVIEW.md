# BERWA SHOP - Complete System Overview

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT (BROWSER)                         │
│                    React + Vite Application                     │
│                     http://localhost:5173                       │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                    HTTP/HTTPS │ (Axios)
                               │
┌──────────────────────────────▼──────────────────────────────────┐
│                    NODE.JS/EXPRESS SERVER                       │
│                      http://localhost:5000                      │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ API Routes & Controllers                              │   │
│  │ • Authentication (Register, Login, Profile)           │   │
│  │ • Products (CRUD)                                     │   │
│  │ • Stock In (Create, Read, Update, Delete)             │   │
│  │ • Stock Out (Create, Read, Update, Delete)            │   │
│  │ • Reports (Stock, Daily, Weekly)                      │   │
│  │ • Middleware (JWT Authentication)                     │   │
│  └─────────────────────────────────────────────────────────┘   │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                    MongoDB    │ (Mongoose)
                   Connection  │
                               │
┌──────────────────────────────▼──────────────────────────────────┐
│                    MONGODB DATABASE                             │
│                    Database: berwashop                          │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Collections:                                            │   │
│  │ • shopkeepers (Users)                                  │   │
│  │ • products (Inventory)                                 │   │
│  │ • productin (Stock In Records)                         │   │
│  │ • productout (Stock Out Records)                       │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 📊 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│ USER REGISTRATION / LOGIN                                       │
└─────────────────────────────────────────────────────────────────┘
          │                                    │
          ▼                                    ▼
    ┌──────────────┐                  ┌──────────────┐
    │ Registration │◄────────────────►│   Database   │
    │   Page       │                  │ (Shopkeeper) │
    └──────────────┘                  └──────────────┘
          │
          ▼ (JWT Token)
    ┌──────────────────────────────────────────────┐
    │        AUTHENTICATED DASHBOARD               │
    │ Shows: Products, Stock In/Out, Reports       │
    └──────────────────────────────────────────────┘
          │
    ┌─────┼─────┬─────────┬──────────┐
    │     │     │         │          │
    ▼     ▼     ▼         ▼          ▼
┌────┐┌────┐┌────┐┌──────┐┌────────┐
│Prod││Stck││Stck││Report│Dashboard│
│ucts││ In ││Out ││s     │History  │
└────┘└────┘└────┘└──────┘└────────┘
    │     │     │         │          │
    └─────┴─────┴─────────┴──────────┘
          │
          ▼
    ┌──────────────────────────────────────────────┐
    │      API ENDPOINTS (All Require JWT)         │
    ├──────────────────────────────────────────────┤
    │ POST   /api/products                         │
    │ GET    /api/products                         │
    │ PUT    /api/products/:code                   │
    │ DELETE /api/products/:code                   │
    │                                              │
    │ POST   /api/stock/in                         │
    │ GET    /api/stock/in                         │
    │ PUT    /api/stock/in/:id                     │
    │ DELETE /api/stock/in/:id                     │
    │                                              │
    │ POST   /api/stock/out                        │
    │ GET    /api/stock/out                        │
    │ PUT    /api/stock/out/:id                    │
    │ DELETE /api/stock/out/:id                    │
    │                                              │
    │ GET    /api/stock/report/stock               │
    │ GET    /api/stock/report/daily-weekly        │
    └──────────────────────────────────────────────┘
          │
          ▼
    ┌──────────────────────────────────────────────┐
    │      DATABASE OPERATIONS                     │
    ├──────────────────────────────────────────────┤
    │ CREATE • READ • UPDATE • DELETE               │
    └──────────────────────────────────────────────┘
```

## 🔐 Authentication Flow

```
┌──────────────────────────────────────────────────────────────────┐
│ LOGIN / REGISTER                                                 │
│ ┌────────────────────────────────────────────────────────────┐  │
│ │ User enters credentials → Form Validation → API Call       │  │
│ └────────────────────────────────────────────────────────────┘  │
│                              │                                   │
│                              ▼                                   │
│ ┌────────────────────────────────────────────────────────────┐  │
│ │ Backend:                                                   │  │
│ │ • Verify credentials                                       │  │
│ │ • Hash password with bcryptjs                              │  │
│ │ • Create JWT token                                         │  │
│ └────────────────────────────────────────────────────────────┘  │
│                              │                                   │
│                              ▼                                   │
│ ┌────────────────────────────────────────────────────────────┐  │
│ │ Frontend:                                                  │  │
│ │ • Store token in localStorage                              │  │
│ │ • Set in Authorization header (Bearer <token>)             │  │
│ │ • Redirect to dashboard                                    │  │
│ └────────────────────────────────────────────────────────────┘  │
│                              │                                   │
│                              ▼                                   │
│ ┌────────────────────────────────────────────────────────────┐  │
│ │ Protected Routes:                                          │  │
│ │ • Check if token exists                                    │  │
│ │ • Verify token is valid                                    │  │
│ │ • Allow access if valid, redirect to login if not          │  │
│ └────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

## 📦 Dependency Tree

```
BACKEND DEPENDENCIES:
├── express (4.18.2) - Web framework
├── mongoose (7.5.0) - MongoDB ODM
├── bcryptjs (2.4.3) - Password hashing
├── jsonwebtoken (9.0.2) - JWT tokens
├── dotenv (16.3.1) - Environment variables
├── cors (2.8.5) - Cross-origin support
├── express-validator (7.0.0) - Validation
└── nodemon (dev) - Auto-reload

FRONTEND DEPENDENCIES:
├── react (19.2.0) - UI library
├── react-dom (19.2.0) - DOM rendering
├── react-router-dom (6.17.0) - Routing
├── axios (1.6.0) - HTTP client
└── vite (7.2.4) - Build tool
```

## 🗂️ File Organization

```
BACKEND (/server_shop):
config/
├── database.js (MongoDB connection)
controller/
├── authController.js (JWT, password, registration)
├── productController.js (Product CRUD)
└── stockController.js (Stock operations & reports)
middleware/
└── auth.js (JWT verification)
models/
├── Shopkeeper.js (User schema)
├── Product.js (Product schema)
├── ProductIn.js (Stock in schema)
└── ProductOut.js (Stock out schema)
routes/
├── authRoutes.js (Register, login, profile)
├── productRoutes.js (Product endpoints)
└── stockRoutes.js (Stock & report endpoints)

FRONTEND (/client_shop/src):
api/
├── client.js (Axios setup)
└── endpoints.js (API calls)
components/
└── ProtectedRoute.jsx (Route protection)
context/
└── AuthContext.jsx (Auth state)
pages/
├── Login.jsx (Login page)
├── Register.jsx (Registration page)
├── Dashboard.jsx (Main dashboard)
├── Products.jsx (Product management)
├── StockIn.jsx (Stock in tracking)
├── StockOut.jsx (Stock out tracking)
├── Reports.jsx (Report generation)
└── *.css (Styling for each page)
```

## 🔄 Request/Response Cycle

```
CLIENT (React)
    │
    │ 1. User Action (Click, Submit)
    ▼
FORM VALIDATION
    │ ✓ Valid
    ▼
API CALL (Axios)
    │ + Authorization Header
    │ + Request Body
    ▼
SERVER (Express)
    │
    ├─► MIDDLEWARE (Auth Check)
    │   │
    │   └─► Verify JWT Token
    │
    ├─► CONTROLLER (Business Logic)
    │   │
    │   ├─► Input Validation
    │   ├─► Database Operation
    │   └─► Error Handling
    │
    ├─► DATABASE (MongoDB)
    │   │
    │   └─► Query/Insert/Update/Delete
    │
    └─► RESPONSE
        │ {success, data/message}
        │
        ▼
CLIENT (React)
    │
    ├─► Handle Response
    ├─► Update State
    ├─► Show Message
    └─► Re-render UI
```

## 🎨 UI Component Hierarchy

```
App.jsx
├── Router (React Router)
    ├── <Route path="/login"> → Login.jsx
    ├── <Route path="/register"> → Register.jsx
    ├── <ProtectedRoute>
    │   ├── Dashboard.jsx
    │   │   └── Menu → Navigation
    │   ├── Products.jsx
    │   │   ├── ProductForm
    │   │   └── ProductTable
    │   ├── StockIn.jsx
    │   │   ├── StockForm
    │   │   └── StockTable
    │   ├── StockOut.jsx
    │   │   ├── StockForm
    │   │   └── StockTable
    │   └── Reports.jsx
    │       ├── FilterForm
    │       └── ReportDisplay
    │
    └── AuthProvider (Context)
        ├── useAuth Hook
        └── Auth State (user, token, login, logout)
```

## 📈 Data Model Relationships

```
┌─────────────────────┐
│    SHOPKEEPER       │
├─────────────────────┤
│ shopkeeperId (PK)   │
│ userName            │
│ password (hashed)   │
└─────────────────────┘
         │
         │ (1 shopkeeper can manage many products)
         │
┌─────────────────────┐
│     PRODUCT         │
├─────────────────────┤
│ productCode (PK)    │
│ productName         │
│ category            │◄────┐
└─────────────────────┘     │ (Foreign Key)
         │                  │
    ┌────┴────────┬─────────┘
    │             │
    ▼             ▼
┌─────────────┐┌──────────────┐
│ PRODUCT IN  ││ PRODUCT OUT  │
├─────────────┤├──────────────┤
│ productCode ││ productCode  │
│ date        ││ date         │
│ quantity    ││ quantity     │
│ uniquePrice ││ uniquePrice  │
│ totalPrice  ││ totalPrice   │
│ notes       ││ notes        │
└─────────────┘└──────────────┘
```

## 🚦 Status & Health Checks

```
BEFORE STARTING:
┌─────────────────────────────────────────┐
│ ✅ Node.js installed & v14+              │
│ ✅ MongoDB installed or Atlas account    │
│ ✅ All files created                     │
│ ✅ Dependencies installed                │
│ ✅ Environment files configured          │
└─────────────────────────────────────────┘

AFTER STARTING:
┌─────────────────────────────────────────┐
│ ✅ Backend running on :5000              │
│ ✅ Frontend running on :5173             │
│ ✅ MongoDB connected                     │
│ ✅ API responding                        │
│ ✅ Authentication working                │
│ ✅ Database operations working           │
└─────────────────────────────────────────┘
```

## 🎯 Development Workflow

```
1. USER OPENS APPLICATION
   │
   ▼
2. NOT AUTHENTICATED?
   ├─► Redirect to /login
   │
   ▼
3. LOGIN/REGISTER
   ├─► Send credentials
   ├─► Receive JWT token
   ├─► Store in localStorage
   │
   ▼
4. AUTHENTICATED
   ├─► Redirect to /dashboard
   │
   ▼
5. USER NAVIGATES
   ├─► Products → Add/Edit/Delete
   ├─► Stock In → Record input
   ├─► Stock Out → Record output
   ├─► Reports → View analytics
   │
   ▼
6. EACH ACTION
   ├─► Send API request with token
   ├─► Server validates token
   ├─► Process request
   ├─► Update database
   ├─► Return response
   ├─► Update UI
   │
   ▼
7. LOGOUT
   └─► Remove token → Redirect to login
```

## 📋 Checklist for Go-Live

```
BEFORE LAUNCH:
□ MongoDB is running/configured
□ Backend server starts without errors
□ Frontend server starts without errors
□ Can register new user
□ Can login with credentials
□ Can navigate all pages
□ Can perform all CRUD operations
□ Calculations work correctly
□ Reports generate correctly
□ No console errors

SECURITY:
□ Changed JWT_SECRET
□ Set NODE_ENV=production
□ Updated API URL for production
□ Verified CORS settings
□ Tested with real data

DEPLOYMENT:
□ Code committed to git
□ README reviewed
□ Documentation updated
□ Database backed up
□ Monitoring configured
```

---

This diagram provides a complete visual overview of the BERWA SHOP system architecture, data flow, and component relationships. Use it as a reference while developing and deploying the application.
