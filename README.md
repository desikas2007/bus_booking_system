# Bus Ticket Booking System

A comprehensive full-stack bus ticket booking platform with user authentication, seat selection, booking management, payment integration, PDF e-ticket generation, and admin panel.

## 🎯 Features

### User Features
- ✅ User Registration & Authentication (JWT)
- ✅ Search buses by route, date, and destination
- ✅ Interactive seat selection UI
- ✅ Real-time seat availability
- ✅ Instant booking confirmation
- ✅ Payment processing (Razorpay integration)
- ✅ PDF e-ticket generation
- ✅ Booking history and management
- ✅ Booking cancellation
- ✅ User profile management

### Admin Features
- ✅ Admin Dashboard with statistics
- ✅ Bus management (add/edit)
- ✅ Route management
- ✅ Booking monitoring
- ✅ Revenue analytics
- ✅ Real-time charts and graphs

## 📋 Project Structure

```
bus-booking-system/
├── backend/
│   ├── models/              # Sequelize models
│   ├── controllers/         # Business logic
│   ├── routes/             # API routes
│   ├── middleware/         # Auth middleware
│   ├── config/             # Database config
│   ├── server.js           # Express app
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── context/        # React Context
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   ├── tailwind.config.js
│   ├── package.json
│   └── .env
│
├── database_setup.sql      # Database schema
├── README.md
└── SETUP_GUIDE.md
```

## 🛠 Tech Stack

- **Frontend:** React 18 + Tailwind CSS + Framer Motion
- **Backend:** Node.js + Express.js + Sequelize ORM
- **Database:** MySQL
- **Authentication:** JWT (JSON Web Tokens)
- **Additional:** jsPDF, Recharts, Axios, React Router v6

## 📋 Prerequisites

- Node.js (v14+)
- npm or yarn
- MySQL Server (v5.7+)
- Git

## 🚀 Quick Start

### 1. Database Setup

```bash
# Open MySQL and run
mysql -u root -p < database_setup.sql

# Or copy-paste the SQL from database_setup.sql file
```

### 2. Backend Installation

```bash
cd backend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Update .env with your credentials
# Edit these in .env:
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=bus_booking
# JWT_SECRET=your_secret_key

# Start server
npm run dev
```

Server runs on `http://localhost:5000`

### 3. Frontend Installation

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

App runs on `http://localhost:3000`

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me
```

### Buses
```
GET    /api/buses/search?source=X&destination=Y&date=Z
GET    /api/buses/:routeId/seats
GET    /api/buses
```

### Bookings
```
POST   /api/bookings
GET    /api/bookings/my-bookings
DELETE /api/bookings/:bookingId
GET    /api/bookings/:bookingId/ticket
GET    /api/bookings (admin)
```

### Payments
```
POST   /api/payments
GET    /api/payments/:paymentId
```

### Admin
```
POST   /api/admin/bus
POST   /api/admin/route
GET    /api/admin/stats
DELETE /api/admin/route/:routeId
```

### Users
```
GET    /api/users/profile
PUT    /api/users/profile
```

## 🗄 Database Schema

### Tables
- **users** - User accounts and credentials
- **buses** - Bus information
- **routes** - Bus routes with timings
- **seats** - Seat details
- **bookings** - Booking records
- **payments** - Payment transactions

## 🔐 Authentication

Uses JWT tokens stored in localStorage. Protected routes require valid token.

```javascript
Authorization: Bearer <token>
```

## 🎨 UI Components

- Responsive Navigation Bar
- Interactive Bus Search Form
- Seat Selection Grid
- Booking Cards
- Admin Dashboard with Charts
- User Profile Section
- Footer with Links

## 📱 Responsive Design

- Mobile-first approach
- Tailwind CSS responsive utilities
- Works on all devices (320px - 2560px+)

## 🚀 Deployment

### Backend (Heroku/Render)
```bash
git push heroku main
```

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy build folder
```

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=bus_booking
DB_PORT=3306
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret
```

**Frontend (.env)**
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :5000
kill -9 <PID>
```

### Database Connection Error
- Ensure MySQL is running
- Verify credentials in .env
- Check database exists

### Module Not Found
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 📚 Additional Resources

- See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed setup instructions
- See [database_setup.sql](database_setup.sql) for database schema

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

ISC

## 👨‍💻 Author

Bus Booking System Development Team

---

**Last Updated:** April 28, 2026
