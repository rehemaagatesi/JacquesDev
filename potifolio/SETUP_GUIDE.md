# Jacques Portfolio with Authentication

This project is a portfolio website with user authentication using JWT and MongoDB.

## Project Structure

```
JacquesFiles/
├── src/                    # Frontend (React with Vite)
│   ├── pages/
│   │   ├── Login.jsx      # Login/Register page
│   │   └── Potifolio.jsx  # Main portfolio page
│   ├── context/
│   │   └── AuthContext.jsx # Auth state management
│   ├── App.jsx            # Main app with routing
│   └── main.jsx
├── backend/               # Backend (Express.js)
│   ├── routes/
│   │   ├── auth.js        # Login/Register endpoints
│   │   └── portfolio.js   # Protected portfolio endpoints
│   ├── middleware/
│   │   └── auth.js        # JWT verification
│   ├── models/
│   │   └── User.js        # User schema
│   ├── server.js          # Main server
│   ├── package.json
│   └── .env               # Environment variables
├── package.json
└── vite.config.js
```

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally or Atlas URI)
- npm or yarn

### Backend Setup

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Edit `.env` file with your values:
   ```
   MONGODB_URI=mongodb://localhost:27017/jacques-portfolio
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
   PORT=5000
   NODE_ENV=development
   ```

4. **Start MongoDB:**
   - If using MongoDB locally: `mongod`
   - Or use MongoDB Atlas with connection string

5. **Run the backend:**
   ```bash
   npm start      # Production
   npm run dev    # Development (with watch mode)
   ```

   Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

   Frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication Routes (`/api/auth`)

- **POST /register**
  - Body: `{ username, email, password, confirmPassword }`
  - Returns: `{ token, user }`

- **POST /login**
  - Body: `{ username, password }`
  - Returns: `{ token, user }`

### Portfolio Routes (`/api/portfolio`)
*All routes require authentication header: `Authorization: Bearer <token>`*

- **GET /data**
  - Returns: Portfolio data

- **PUT /update**
  - Body: `{ bio, email }`
  - Returns: Updated data

## Features

✅ User registration and login
✅ JWT token-based authentication
✅ Protected portfolio routes
✅ MongoDB database
✅ Responsive design
✅ Secure password hashing with bcryptjs
✅ Automatic token refresh in localStorage
✅ Error handling and validation

## Security Notes

- Change `JWT_SECRET` in production to a long, random string
- Use HTTPS in production
- Store tokens securely (httpOnly cookies recommended)
- Validate all inputs on backend
- Update CORS origin for production domain

## Testing

### Register a new user:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"jacques","email":"jacques@example.com","password":"password123","confirmPassword":"password123"}'
```

### Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"jacques","password":"password123"}'
```

### Get portfolio data (replace TOKEN):
```bash
curl -X GET http://localhost:5000/api/portfolio/data \
  -H "Authorization: Bearer TOKEN"
```

## Troubleshooting

**Backend won't start:**
- Check if MongoDB is running
- Verify port 5000 is not in use
- Check `.env` file configuration

**Can't login from frontend:**
- Verify backend is running on port 5000
- Check if CORS is properly configured
- Check browser console for error messages

**Token errors:**
- Clear localStorage and try logging in again
- Check JWT_SECRET in .env matches between requests
- Verify token hasn't expired (7 days default)

## Future Enhancements

- Email verification
- Password reset functionality
- User profile management
- Rate limiting on auth endpoints
- Refresh token implementation
- Portfolio customization per user
- Admin dashboard
