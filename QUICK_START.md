# BERWA SHOP - Quick Start Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- MongoDB (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community) OR use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- A code editor (VS Code recommended)

## Installation & Setup

### Step 1: Start MongoDB

**If using local MongoDB:**
```bash
mongod
```

**If using MongoDB Atlas:**
- Create an account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a cluster and get your connection string
- You'll use this string in the server .env file

### Step 2: Setup Backend Server

1. Open terminal and navigate to server_shop:
```bash
cd server_shop
```

2. Install dependencies (already done):
```bash
npm install
```

3. Environment variables are already configured in `.env`:
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/berwashop
JWT_SECRET=your_jwt_secret_key_change_in_production
```

**If using MongoDB Atlas:**
Replace `MONGODB_URI` with your connection string:
```
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/berwashop
```

4. Start the server:
```bash
npm run dev
```

You should see:
```
Server is running on port 5000
Environment: development
MongoDB Connected Successfully
```

### Step 3: Setup Frontend (in a new terminal)

1. Navigate to client_shop:
```bash
cd client_shop
```

2. Install dependencies (already done):
```bash
npm install
```

3. Environment variables are already configured in `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

You should see:
```
VITE v7.x.x building for development...
Local: http://localhost:5173/
```

## Access the Application

Open your browser and go to: **http://localhost:5173**

## First Time Usage

### 1. Register a New Account
- Click "Register here" link on login page
- Fill in:
  - **Shopkeeper ID**: e.g., `SK001` or your unique ID
  - **Username**: Your preferred username
  - **Password**: At least 6 characters
  - **Confirm Password**: Same as password
- Click "Register"

### 2. Login
- Use the credentials you just created
- Click "Login"

### 3. Add Products
1. Click "Products" from dashboard
2. Click "+ Add Product"
3. Fill in:
   - **Product Code**: e.g., `SHOE001`, `CLOTH001`
   - **Product Name**: e.g., `Nike Air Max`, `Cotton T-Shirt`
   - **Category**: Select Shoes or Clothes
4. Click "Add Product"

### 4. Record Stock In
1. Click "Stock In" from dashboard
2. Click "+ Add Record"
3. Fill in:
   - **Product**: Select from dropdown
   - **Quantity**: Number of items
   - **Unit Price**: Price per item
   - **Notes**: Optional notes
4. Click "Add Record"

### 5. Record Stock Out
1. Click "Stock Out" from dashboard
2. Click "+ Add Record"
3. Fill in same information as Stock In
4. Click "Add Record"

### 6. View Reports
1. Click "Reports" from dashboard
2. Select Report Type:
   - **Stock Report**: Overall summary for a product
   - **Daily Report**: Detailed daily transactions
   - **Weekly Report**: Weekly summary
3. Set date range and click "Generate Report"
4. Optionally click "Print" to print the report

## Project Files Summary

### Backend Files Created
- `server.js` - Main server file
- `config/database.js` - MongoDB connection
- `models/` - Mongoose schemas (4 files)
- `controller/` - Business logic (3 files)
- `routes/` - API endpoints (3 files)
- `middleware/auth.js` - JWT authentication
- `.env` - Environment configuration

### Frontend Files Created
- `src/App.jsx` - Main app with routing
- `src/context/AuthContext.jsx` - Authentication state
- `src/api/` - API calls (2 files)
- `src/components/ProtectedRoute.jsx` - Route protection
- `src/pages/` - Page components (7 files) + styles
- `.env` - Environment configuration

## Common Commands

### Backend
```bash
# Start development server
npm run dev

# Start production server
npm start

# Run tests
npm test
```

### Frontend
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Troubleshooting

### Issue: "MongoDB connection error"
- **Solution**: Ensure MongoDB is running or connection string is correct

### Issue: "Cannot connect to server"
- **Solution**: Check if backend is running on http://localhost:5000
- In frontend, verify `.env` VITE_API_URL is correct

### Issue: "CORS error"
- **Solution**: Backend already has CORS enabled, restart both servers

### Issue: "Port 5000 already in use"
- **Solution**: 
  1. Kill the process: `lsof -ti:5000 | xargs kill` (Mac/Linux)
  2. Or change PORT in `.env` to 5001, 5002, etc.

### Issue: "Module not found"
- **Solution**: Run `npm install` in the respective directory

## API Testing

You can test the API using:
- **Postman** - [Download](https://www.postman.com/downloads/)
- **Insomnia** - [Download](https://insomnia.rest/download)
- **Thunder Client** - VS Code extension

### Example API Calls

**Register:**
```
POST http://localhost:5000/api/auth/register
Body: {
  "shopkeeperId": "SK001",
  "userName": "admin",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Login:**
```
POST http://localhost:5000/api/auth/login
Body: {
  "userName": "admin",
  "password": "password123"
}
```

**Get All Products:**
```
GET http://localhost:5000/api/products
Header: Authorization: Bearer <token>
```

## Next Steps

1. Familiarize yourself with the dashboard
2. Create test products
3. Add some stock in/out records
4. Generate reports to see the data in action
5. Explore all features

## Support & Documentation

- Full README: See `/README.md`
- API Documentation: Check routes files in `server_shop/routes/`
- Database Schema: See `/README.md` Database Schema section

## Security Notes

⚠️ **Important**: The current setup is for development only.

For production deployment:
1. Change `JWT_SECRET` to a strong, random string
2. Change `NODE_ENV` to `production`
3. Use MongoDB Atlas with authentication
4. Enable HTTPS
5. Add input validation and sanitization
6. Implement rate limiting
7. Add proper error handling

## Happy Coding! 🚀

Now you have a fully functional MERN stack application for BERWA SHOP. Start managing your inventory!
