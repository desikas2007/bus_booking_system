# Quick Reference Guide - Bus Booking System

## 🚀 Quick Commands

### Backend
```bash
cd backend
npm install              # Install dependencies
npm run dev             # Start with nodemon
npm start               # Start without nodemon
```

### Frontend
```bash
cd frontend
npm install             # Install dependencies
npm start               # Start development server
npm run build           # Build for production
npm test                # Run tests
```

### Database
```bash
mysql -u root -p
mysql> source database_setup.sql;
```

---

## 🔗 Important URLs

| Component | URL |
|-----------|-----|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:5000 |
| API Base | http://localhost:5000/api |
| Health Check | http://localhost:5000/api/health |

---

## 🧪 Test Credentials

### User Account
```
Email: user@test.com
Password: password123
Phone: 9999999999
Role: user
```

### Admin Account
```
Email: admin@bushub.com
Password: admin123
Phone: 9999999999
Role: admin
```

---

## 📍 Key Routes

### Frontend Routes
- `/` - Home page
- `/login` - Login page
- `/register` - Registration page
- `/search` - Search buses
- `/book/:routeId` - Booking page
- `/bookings` - My bookings
- `/admin` - Admin dashboard

### API Routes
- `/api/auth/*` - Authentication
- `/api/buses/*` - Bus operations
- `/api/bookings/*` - Booking operations
- `/api/payments/*` - Payment operations
- `/api/admin/*` - Admin operations
- `/api/users/*` - User operations

---

## 🔐 JWT Token

**Location:** localStorage under key `token`

**Usage:** Automatically added to API requests via interceptor

**Format:** `Authorization: Bearer <token>`

---

## 📊 Database Tables

| Table | Records | Purpose |
|-------|---------|---------|
| users | User accounts | 0+ |
| buses | Bus details | 0+ |
| routes | Bus routes | 0+ |
| seats | Seat details | Depends on buses |
| bookings | Booking records | 0+ |
| payments | Payment records | 0+ |

---

## 🎨 Tailwind Colors

- **Primary:** Blue (#3b82f6)
- **Success:** Green (#10b981)
- **Warning:** Yellow (#f59e0b)
- **Danger:** Red (#ef4444)
- **Gray:** Gray (#6b7280)

---

## 🔧 Environment Variables

### Backend (.env)
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=bus_booking
DB_PORT=3306
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 📦 Key Dependencies

### Backend
- express - Web framework
- sequelize - ORM
- mysql2 - Database driver
- jsonwebtoken - JWT auth
- bcryptjs - Password hashing
- cors - CORS middleware
- dotenv - Environment variables

### Frontend
- react - UI library
- react-router-dom - Routing
- tailwindcss - Styling
- axios - HTTP client
- framer-motion - Animations
- jspdf - PDF generation
- recharts - Charts

---

## 🐛 Debugging

### Check Server Logs
```bash
# Backend logs show in terminal where npm run dev is running
# Look for "Server running on port 5000"
```

### Check Browser Console
- Open DevTools (F12)
- Go to Console tab
- Look for API errors or client-side errors

### Check Network Tab
- Open DevTools
- Go to Network tab
- Make API call
- See response status and data

---

## 🚀 Deployment

### Backend (Heroku)
```bash
heroku login
git push heroku main
```

### Frontend (Vercel)
```bash
vercel deploy
```

---

## 📚 File Locations

| File | Purpose |
|------|---------|
| database_setup.sql | Database schema |
| README.md | Main documentation |
| SETUP_GUIDE.md | Detailed setup |
| IMPLEMENTATION.md | What was built |
| backend/package.json | Backend deps |
| frontend/package.json | Frontend deps |

---

## ✅ Common Workflows

### Register New User
1. Go to /register
2. Fill form with name, email, phone, password
3. Click Register
4. Automatically redirected to login

### Search and Book Bus
1. Click "Search Buses"
2. Enter from, to, date
3. Click Search
4. Select bus from results
5. Click "Book Now"
6. Select seat from grid
7. Click "Confirm Booking"
8. Payment processed
9. E-ticket generated

### Admin Add Bus
1. Login as admin
2. Go to /admin
3. Fill "Add New Bus" form
4. Click "Add Bus"
5. Seats auto-created

### Admin Add Route
1. Go to Admin Dashboard
2. Fill "Add New Route" form
3. Select bus ID
4. Enter source, destination
5. Set departure/arrival times
6. Enter price
7. Click "Add Route"

---

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### Database Connection Failed
- Check MySQL is running
- Verify .env credentials
- Check database exists

### Dependencies Error
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

### CORS Error
- Check backend CORS middleware
- Verify frontend API URL matches backend

---

## 📞 Support Files

- **README.md** - Main guide
- **SETUP_GUIDE.md** - Detailed setup
- **IMPLEMENTATION.md** - What was built
- **QUICK_REFERENCE.md** - This file

---

*Last Updated: April 28, 2026*
