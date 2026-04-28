const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/database');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Connection
db.sequelize.sync({ alter: false }).then(async () => {
  console.log("✅ Database synced successfully");
  
  // Seed database if empty
  try {
    const busCount = await db.Bus.count();
    if (busCount === 0) {
      console.log("🌱 Seeding database with sample data...");
      
      // Tomorrow's date
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(8, 0, 0, 0);

      // Day after tomorrow
      const dayAfter = new Date();
      dayAfter.setDate(dayAfter.getDate() + 1);
      dayAfter.setHours(14, 0, 0, 0);

      // Create Bus 1
      const b1 = await db.Bus.create({
        bus_number: 'BUS-001',
        type: 'AC',
        total_seats: 50,
        operator: 'Express Tours'
      });
      console.log('✅ Bus 1 created');

      // Create Bus 2
      const b2 = await db.Bus.create({
        bus_number: 'BUS-002',
        type: 'Non-AC',
        total_seats: 50,
        operator: 'Comfort Travels'
      });
      console.log('✅ Bus 2 created');

      // Create Route 1
      await db.Route.create({
        bus_id: b1.id,
        source: 'New York',
        destination: 'Boston',
        departure_time: tomorrow,
        arrival_time: new Date(tomorrow.getTime() + 7200000),
        price: 50,
        available_seats: 50
      });
      console.log('✅ Route 1 created (New York → Boston)');

      // Create Route 2
      await db.Route.create({
        bus_id: b2.id,
        source: 'New York',
        destination: 'Philadelphia',
        departure_time: dayAfter,
        arrival_time: new Date(dayAfter.getTime() + 5400000),
        price: 35,
        available_seats: 50
      });
      console.log('✅ Route 2 created (New York → Philadelphia)');

      // Create seats for Bus 1
      for (let i = 1; i <= 50; i++) {
        const row = Math.floor((i - 1) / 5) + 1;
        const col = String.fromCharCode(65 + ((i - 1) % 5));
        await db.Seat.create({
          bus_id: b1.id,
          seat_number: `${row}${col}`,
          is_booked: false
        });
      }
      console.log('✅ 50 seats created for Bus 1');

      // Create seats for Bus 2
      for (let i = 1; i <= 50; i++) {
        const row = Math.floor((i - 1) / 5) + 1;
        const col = String.fromCharCode(65 + ((i - 1) % 5));
        await db.Seat.create({
          bus_id: b2.id,
          seat_number: `${row}${col}`,
          is_booked: false
        });
      }
      console.log('✅ 50 seats created for Bus 2');
      console.log('✅ Database seeding completed!');
    } else {
      console.log('✅ Database already populated');
    }
  } catch (err) {
    console.error('❌ Seeding error:', err.message);
  }
}).catch(err => {
  console.error("❌ Error syncing database:", err);
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/buses', require('./routes/busRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ 
    error: err.message || 'Internal Server Error' 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
