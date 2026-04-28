const { Sequelize } = require('sequelize');
require('dotenv').config();
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../database.sqlite'),
  logging: false
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.User = require('../models/User')(sequelize, Sequelize);
db.Bus = require('../models/Bus')(sequelize, Sequelize);
db.Route = require('../models/Route')(sequelize, Sequelize);
db.Seat = require('../models/Seat')(sequelize, Sequelize);
db.Booking = require('../models/Booking')(sequelize, Sequelize);
db.Payment = require('../models/Payment')(sequelize, Sequelize);

// Define associations
db.User.hasMany(db.Booking, { foreignKey: 'user_id' });
db.Booking.belongsTo(db.User, { foreignKey: 'user_id' });

db.Bus.hasMany(db.Route, { foreignKey: 'bus_id' });
db.Route.belongsTo(db.Bus, { foreignKey: 'bus_id' });

db.Bus.hasMany(db.Seat, { foreignKey: 'bus_id' });
db.Seat.belongsTo(db.Bus, { foreignKey: 'bus_id' });

db.Route.hasMany(db.Booking, { foreignKey: 'route_id' });
db.Booking.belongsTo(db.Route, { foreignKey: 'route_id' });

db.Seat.hasMany(db.Booking, { foreignKey: 'seat_id' });
db.Booking.belongsTo(db.Seat, { foreignKey: 'seat_id' });

db.Booking.hasOne(db.Payment, { foreignKey: 'booking_id' });
db.Payment.belongsTo(db.Booking, { foreignKey: 'booking_id' });

module.exports = db;
