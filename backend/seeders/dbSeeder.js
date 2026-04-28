const db = require('./config/database');

const seedDatabase = async () => {
  try {
    console.log('Starting database seeding...');

    // Check if buses already exist
    const existingBuses = await db.Bus.count();
    if (existingBuses > 0) {
      console.log('✅ Database already seeded');
      return;
    }

    // Create sample buses
    const bus1 = await db.Bus.create({
      bus_number: 'BUS-001',
      type: 'AC',
      total_seats: 50,
      operator: 'Express Tours'
    });

    const bus2 = await db.Bus.create({
      bus_number: 'BUS-002',
      type: 'Non-AC',
      total_seats: 50,
      operator: 'Comfort Travels'
    });

    const bus3 = await db.Bus.create({
      bus_number: 'BUS-003',
      type: 'Sleeper',
      total_seats: 30,
      operator: 'Night Riders'
    });

    console.log('✅ Buses created');

    // Create sample routes with proper dates
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(8, 0, 0, 0);

    const tomorrow2 = new Date();
    tomorrow2.setDate(tomorrow2.getDate() + 1);
    tomorrow2.setHours(14, 0, 0, 0);

    const day3 = new Date();
    day3.setDate(day3.getDate() + 2);
    day3.setHours(10, 0, 0, 0);

    const route1 = await db.Route.create({
      bus_id: bus1.id,
      source: 'New York',
      destination: 'Boston',
      departure_time: tomorrow,
      arrival_time: new Date(tomorrow.getTime() + 3600000),
      price: 50,
      available_seats: 50
    });

    const route2 = await db.Route.create({
      bus_id: bus2.id,
      source: 'New York',
      destination: 'Philadelphia',
      departure_time: tomorrow2,
      arrival_time: new Date(tomorrow2.getTime() + 3600000),
      price: 35,
      available_seats: 50
    });

    const route3 = await db.Route.create({
      bus_id: bus3.id,
      source: 'Boston',
      destination: 'Chicago',
      departure_time: day3,
      arrival_time: new Date(day3.getTime() + 3600000),
      price: 120,
      available_seats: 30
    });

    console.log('✅ Routes created');

    // Create seats for bus 1 (50 seats)
    const seats1 = [];
    for (let i = 1; i <= 50; i++) {
      const row = Math.floor((i - 1) / 5) + 1;
      const col = String.fromCharCode(65 + ((i - 1) % 5));
      seats1.push({
        bus_id: bus1.id,
        seat_number: `${row}${col}`,
        is_booked: false
      });
    }
    await db.Seat.bulkCreate(seats1);

    // Create seats for bus 2 (50 seats)
    const seats2 = [];
    for (let i = 1; i <= 50; i++) {
      const row = Math.floor((i - 1) / 5) + 1;
      const col = String.fromCharCode(65 + ((i - 1) % 5));
      seats2.push({
        bus_id: bus2.id,
        seat_number: `${row}${col}`,
        is_booked: false
      });
    }
    await db.Seat.bulkCreate(seats2);

    // Create seats for bus 3 (30 seats)
    const seats3 = [];
    for (let i = 1; i <= 30; i++) {
      const row = Math.floor((i - 1) / 5) + 1;
      const col = String.fromCharCode(65 + ((i - 1) % 5));
      seats3.push({
        bus_id: bus3.id,
        seat_number: `${row}${col}`,
        is_booked: false
      });
    }
    await db.Seat.bulkCreate(seats3);

    console.log('✅ Seats created');
    console.log('✅ Database seeding completed successfully!');
  } catch (err) {
    console.error('❌ Seeding error:', err.message);
  }
};

module.exports = seedDatabase;
