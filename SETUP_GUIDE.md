# Bus Ticket Booking System - Complete Setup Guide

## Project Overview
A full-stack bus ticket booking platform with user authentication, seat selection, booking management, payment integration, PDF e-ticket generation, and admin panel.

## Tech Stack
- **Frontend:** React.js + Tailwind CSS + Framer Motion
- **Backend:** Node.js + Express.js
- **Database:** MySQL + Sequelize ORM
- **State Management:** React Context API
- **Payments:** Razorpay Integration (placeholder)
- **Libraries:** jsPDF (tickets), Recharts (admin charts), React Router, Axios

## Project Structure

```
bus-booking-system/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Bus.js
│   │   ├── Route.js
│   │   ├── Seat.js
│   │   ├── Booking.js
│   │   └── Payment.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── busController.js
│   │   ├── bookingController.js
│   │   ├── paymentController.js
│   │   ├── adminController.js
│   │   └── userController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── busRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── paymentRoutes.js
│   │   ├── adminRoutes.js
│   │   └── userRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── config/
│   │   └── database.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── Footer.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── SearchBuses.js
│   │   │   ├── BookingPage.js
│   │   │   ├── MyBookings.js
│   │   │   └── AdminDashboard.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── .env
│
├── README.md
└── database_setup.sql
```

## Installation Steps

### 1. Database Setup

```bash
# Open MySQL
mysql -u root -p

# Run the database setup script
source database_setup.sql

# Create admin user (optional)
INSERT INTO users (name, email, password, phone, role) VALUES 
('Admin', 'admin@bushub.com', 'hashed_password', '9999999999', 'admin');
```

### 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
cp .env.example .env

# Update .env with your database credentials
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=bus_booking
# JWT_SECRET=your_secret_key
# PORT=5000

# Start backend server
npm run dev
```

### 3. Frontend Setup

```bash
# Open new terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

# Start frontend development server
npm start
```

## Core Features

### User Features
- **Authentication:** Register, Login with JWT tokens
- **Bus Search:** Search by source, destination, date
- **Seat Selection:** Interactive seat picker UI
- **Booking:** Reserve seats with instant confirmation
- **Payment:** Razorpay integration (currently simulated)
- **E-Ticket:** Download PDF ticket
- **Booking History:** View all bookings and cancellations
- **Profile:** Update user information

### Admin Features
- **Dashboard:** View statistics (buses, routes, bookings, revenue)
- **Bus Management:** Add new buses with seat configuration
- **Route Management:** Add routes with pricing and schedules
- **Booking Management:** View all bookings and payment status
- **Analytics:** Charts and graphs for insights

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Buses
- `GET /api/buses/search?source=X&destination=Y&date=Z` - Search buses
- `GET /api/buses/:routeId/seats` - Get seats for a route
- `GET /api/buses` - Get all buses

### Bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/my-bookings` - Get user's bookings
- `DELETE /api/bookings/:bookingId` - Cancel booking
- `GET /api/bookings/:bookingId/ticket` - Generate PDF ticket
- `GET /api/bookings` - Get all bookings (admin only)

### Payments
- `POST /api/payments` - Create payment
- `GET /api/payments/:paymentId` - Get payment details

### Admin
- `POST /api/admin/bus` - Add new bus
- `POST /api/admin/route` - Add new route
- `GET /api/admin/stats` - Get dashboard statistics
- `DELETE /api/admin/route/:routeId` - Delete route

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

## Database Schema

### Users
- id, name, email, password, phone, role, timestamps

### Buses
- id, bus_number, type, total_seats, operator, timestamps

### Routes
- id, bus_id, source, destination, departure_time, arrival_time, price, available_seats, timestamps

### Seats
- id, bus_id, seat_number, is_booked, timestamps

### Bookings
- id, booking_id, user_id, route_id, seat_id, status, total_price, booking_date, timestamps

### Payments
- id, booking_id, amount, payment_method, payment_status, transaction_id, timestamps

## Testing the Application

### Test User Credentials
```
Email: user@test.com
Password: password123
Phone: 9999999999
```

### Test Admin Credentials
```
Email: admin@bushub.com
Password: admin123
Role: admin
```

### Test Flow
1. Register new user
2. Search for buses
3. Select route
4. Choose seat
5. Complete booking
6. Download e-ticket
7. Access admin panel (if admin)

## Customization

### Styling
- Tailwind CSS configuration: `frontend/tailwind.config.js`
- Custom styles: `frontend/src/index.css`

### Colors
- Primary: Blue (#3b82f6)
- Success: Green (#10b981)
- Warning: Yellow (#f59e0b)
- Danger: Red (#ef4444)

### Environment Variables
Update `.env` files in both frontend and backend:
- Backend: Database, JWT, Razorpay credentials
- Frontend: API base URL

## Deployment

### Backend Deployment (Heroku/Render)
```bash
# Push to git
git push heroku main
```

### Frontend Deployment (Vercel/Netlify)
```bash
npm run build
# Deploy the build folder
```

## Troubleshooting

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
- Check credentials in .env
- Verify database exists

### Dependency Issues
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## Future Enhancements
- Real Razorpay payment integration
- Email notifications
- SMS alerts
- Real-time seat updates
- Multi-language support
- Mobile app
- Live chat support
- Rating and reviews

## License
ISC

## Support
For support, contact: support@bushub.com
