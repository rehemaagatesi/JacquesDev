# BERWA SHOP - Stock Management System

A complete MERN stack application for managing shop inventory with stock in/out tracking and reporting features.

## Project Overview

BERWA SHOP is a comprehensive stock management system designed for a shoe and clothing shop located in Western Province, Rubavu District. The system provides efficient security, accessibility, and integrity of information about stock-in and stock-out, along with easy report generation.

## Features

- **User Authentication**: Secure login and registration system with JWT
- **Product Management**: Add, edit, delete, and view products (Shoes & Clothes)
- **Stock In Tracking**: Record incoming inventory with date, quantity, and price
- **Stock Out Tracking**: Record outgoing inventory with date, quantity, and price
- **Reports & Analytics**: Generate daily, weekly, and custom period reports
- **Dashboard**: Overview of shop activities and quick statistics
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling

## Database Schema

### Collections

#### Shopkeeper
```
{
  shopkeeperId: String (PK),
  userName: String,
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

#### Product
```
{
  productCode: String (PK),
  productName: String,
  category: String (Shoes|Clothes),
  createdAt: Date,
  updatedAt: Date
}
```

#### ProductIn
```
{
  productCode: String (FK),
  date: Date,
  quantity: Number,
  uniquePrice: Number,
  totalPrice: Number,
  notes: String,
  createdAt: Date
}
```

#### ProductOut
```
{
  productCode: String (FK),
  date: Date,
  quantity: Number,
  uniquePrice: Number,
  totalPrice: Number,
  notes: String,
  createdAt: Date
}
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to server_shop directory:
```bash
cd server_shop
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file:
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/berwashop
JWT_SECRET=your_jwt_secret_key_change_in_production
```

4. Start the server:
```bash
npm run dev
```

The server will start on http://localhost:5000

### Frontend Setup

1. Navigate to client_shop directory:
```bash
cd client_shop
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file:
```
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will be available at http://localhost:5173

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new shopkeeper
- `POST /api/auth/login` - Login shopkeeper
- `GET /api/auth/profile` - Get profile (protected)

### Products
- `GET /api/products` - Get all products (protected)
- `GET /api/products/:productCode` - Get single product (protected)
- `POST /api/products` - Create product (protected)
- `PUT /api/products/:productCode` - Update product (protected)
- `DELETE /api/products/:productCode` - Delete product (protected)

### Stock In
- `GET /api/stock/in` - Get all stock in records (protected)
- `GET /api/stock/in/:id` - Get single record (protected)
- `POST /api/stock/in` - Create stock in record (protected)
- `PUT /api/stock/in/:id` - Update stock in record (protected)
- `DELETE /api/stock/in/:id` - Delete stock in record (protected)

### Stock Out
- `GET /api/stock/out` - Get all stock out records (protected)
- `GET /api/stock/out/:id` - Get single record (protected)
- `POST /api/stock/out` - Create stock out record (protected)
- `PUT /api/stock/out/:id` - Update stock out record (protected)
- `DELETE /api/stock/out/:id` - Delete stock out record (protected)

### Reports
- `GET /api/stock/report/stock` - Get stock report (protected)
- `GET /api/stock/report/daily-weekly` - Get daily/weekly report (protected)

## Project Structure

```
Berwa_Shop/
├── server_shop/
│   ├── config/
│   │   └── database.js
│   ├── controller/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   └── stockController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Shopkeeper.js
│   │   ├── Product.js
│   │   ├── ProductIn.js
│   │   └── ProductOut.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   └── stockRoutes.js
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── .gitignore
│
└── client_shop/
    ├── src/
    │   ├── api/
    │   │   ├── client.js
    │   │   └── endpoints.js
    │   ├── components/
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Products.jsx
    │   │   ├── StockIn.jsx
    │   │   ├── StockOut.jsx
    │   │   ├── Reports.jsx
    │   │   └── (CSS files for each page)
    │   ├── App.jsx
    │   ├── App.css
    │   ├── main.jsx
    │   └── index.css
    ├── .env
    ├── package.json
    └── vite.config.js
```

## Usage

1. **Register**: Create a new shopkeeper account
2. **Login**: Login with your credentials
3. **Add Products**: Add shoes and clothes to your inventory
4. **Record Stock In**: Record incoming inventory
5. **Record Stock Out**: Record outgoing inventory
6. **View Reports**: Generate reports for analysis

## Future Enhancements

- Export reports to PDF/Excel
- Email notifications for low stock
- Mobile app for on-the-go management
- Barcode scanning for products
- Multi-user support with role-based access
- Advanced analytics and charts
- Stock alerts and notifications

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running on localhost:27017
- Check MONGODB_URI in .env file
- Update to MongoDB Atlas URI if using cloud database

### API Connection Error
- Ensure backend server is running on http://localhost:5000
- Check VITE_API_URL in frontend .env file
- Verify CORS settings in backend

### Port Already in Use
- Backend: Change PORT in .env
- Frontend: Vite will auto-select next available port

## License

This project is licensed under the ISC License.

## Support

For issues or questions, please contact the development team.
