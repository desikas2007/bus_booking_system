# bus_booking_system
📋 Project Overview This is a full-stack web application for booking bus tickets online. It's a modern, professional platform that allows users to search for buses, book seats, make payments, and download their tickets. The system includes both user functionality and admin capabilities.
🏗️ Architecture Overview
Bus Booking System
├── Backend (Node.js + Express)
│   ├── Controllers (Business Logic)
│   ├── Routes (API Endpoints)
│   ├── Models (Database Schema)
│   ├── Middleware (Auth, Validation)
│   └── SQLite Database
│
└── Frontend (React 18)
    ├── Pages (Search, Booking, MyBookings)
    ├── Components (Reusable UI)
    ├── Services (API Communication)
    ├── Context (Authentication State)
    └── Tailwind CSS + Framer Motion
    🛠️ Technology Stack
    Backend
Technology	Version	Purpose
Node.js	LTS	JavaScript runtime
Express.js	5.2.1	Web framework & API server
Sequelize	6.35.2	SQLite ORM (Object-Relational Mapper)
SQLite	Latest	File-based database (no server needed)
JWT	9.0.3	Authentication tokens
bcryptjs	3.0.3	Password hashing & security
jsPDF	2.5.1	PDF ticket generation
CORS	2.8.6	Cross-Origin Resource Sharing
dotenv	17.4.2	Environment variables
nodemon	3.1.14	Auto-reload during development
Frontend
Technology	Version	Purpose
React	18	UI library
React Router	6	Client-side routing
Tailwind CSS	3.3.6	Utility-first CSS framework
Framer Motion	10.16.4	Smooth animations
react-toastify	9.1.3	Toast notifications
react-icons	4.12.0	Icon library (Font Awesome, etc.)
Axios	1.6.2	HTTP client for API calls
jsPDF	2.5.1	PDF handling
📊 Database Schema
6 Tables with Relationships:
🎯 Key Features
For Users
✅ User Registration & Login

Secure JWT token-based authentication
Password encryption with bcryptjs
Session persistence
✅ Bus Search

Filter by source & destination
Filter by travel date
Real-time availability
✅ Seat Selection

Interactive seat grid (color-coded)
Visual feedback (Available/Booked/Selected)
Professional animations
✅ Booking System

Select seats and confirm booking
Automatic seat status update
Booking history tracking
✅ Payment Integration

Payment processing (Razorpay ready)
Auto-confirmation on payment
Payment status tracking
✅ Ticket Management

Download tickets as PDF
Download includes full booking details
Professional ticket design
✅ Booking Cancellation

Cancel confirmed bookings
Automatic seat release
Refund status tracking
For Admins
✅ Admin Dashboard

Add new buses
Create routes
View all bookings
System statistics
📁 Project File Structure
🔄 End-to-End User Flow
1. User Registration & Login
2. Bus Search
3. Booking Process
4. Payment Processing
5. Ticket Download
6. Booking Cancellation
🔐 Security Features
✅ Authentication

JWT tokens with expiration (7 days)
Secure password hashing using bcryptjs
Protected API endpoints with middleware
✅ Authorization

Role-based access (User vs Admin)
Private routes (require authentication)
Admin-only endpoints
✅ Data Validation

Server-side input validation
Email verification format
Seat availability checks
🎨 UI/UX Highlights
Responsive Design
Mobile-first approach
Works on all screen sizes
Tailwind CSS for responsive grid
Professional Animations
Framer Motion for smooth transitions
Hover effects on interactive elements
Loading spinners with animations
Fade-in/slide animations for pages
Color-Coded Seat Selection
🔵 Blue = Available (clickable)
🟢 Green = Selected by you
⚫ Gray = Already booked (disabled)
Visual Feedback
Toast notifications for all actions
Loading states on buttons
Success/error messages
Empty state pages with helpful links
📱 Main Pages
Page	Purpose	Features
Login	User authentication	Email/password input, register link
Register	Create new account	Name, email, password, phone
Search Buses	Find available buses	Source, destination, date filters
Booking	Select and confirm seat	Interactive seat grid, booking summary
My Bookings	View booking history	Download tickets, cancel bookings
Payment	Process payment	Amount display, payment method selection
Admin Dashboard	Manage system	Add buses, create routes, view stats
🚀 API Endpoints (20+)
Authentication
POST /auth/register - Create account
POST /auth/login - Login user
GET /auth/me - Get current user
Buses
GET /buses/search?source=&destination=&date= - Search buses
GET /buses/:routeId/seats - Get available seats
GET /buses - Get all buses
Bookings
POST /bookings - Create booking
GET /bookings/my-bookings - Get user's bookings
DELETE /bookings/:bookingId - Cancel booking
GET /bookings/:bookingId/ticket - Download PDF ticket
GET /bookings - Get all bookings (admin)
Payments
POST /payments - Create payment
GET /payments/:paymentId - Get payment details
Admin
POST /admin/bus - Add new bus
POST /admin/route - Create route
GET /admin/stats - Dashboard statistics
DELETE /admin/route/:routeId - Delete route
Users
GET /users/profile - Get user profile
PUT /users/profile - Update profile
🗄️ Database Seeding
On first run, backend automatically creates:

2 Sample Buses

AC Bus (40 seats)
Non-AC Bus (40 seats)
Sleeper Bus (30 seats)
2 Sample Routes

Mumbai → Delhi (Tomorrow)
Delhi → Bangalore (Tomorrow)
100+ Seats (pre-allocated to buses)

Sample Users (for testing)

⚙️ Setup & Running
Prerequisites
Node.js installed
SQLite (built into the project)
Browser (Chrome/Firefox/Edge)
Backend Setup
Frontend Setup
Environment Variables (.env)
✨ Current Status
Component	Status
Backend API	✅ Fully Functional
Database	✅ SQLite Configured
Authentication	✅ JWT Implemented
Bus Search	✅ Working
Seat Selection	✅ Professional UI
Booking System	✅ Complete
Payment Integration	✅ Ready (Razorpay placeholder)
Ticket Download	✅ PDF Generation Working
Admin Panel	✅ Functional
Error Handling	✅ Comprehensive
Frontend Build	✅ No Errors





