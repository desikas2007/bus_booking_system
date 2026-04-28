import React, { useState, useEffect } from 'react';
import { adminService, bookingService } from '../services/api';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FaBus, FaRoute, FaShoppingCart, FaMoneyBillWave } from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newBus, setNewBus] = useState({ bus_number: '', type: '', total_seats: '', operator: '' });
  const [newRoute, setNewRoute] = useState({ bus_id: '', source: '', destination: '', departure_time: '', arrival_time: '', price: '' });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, bookingsRes] = await Promise.all([
        adminService.getDashboardStats(),
        bookingService.getAllBookings()
      ]);
      setStats(statsRes.data);
      setBookings(bookingsRes.data);
    } catch (err) {
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleAddBus = async (e) => {
    e.preventDefault();
    try {
      await adminService.addBus(newBus);
      toast.success('Bus added successfully');
      setNewBus({ bus_number: '', type: '', total_seats: '', operator: '' });
      fetchDashboardData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add bus');
    }
  };

  const handleAddRoute = async (e) => {
    e.preventDefault();
    try {
      await adminService.addRoute(newRoute);
      toast.success('Route added successfully');
      setNewRoute({ bus_id: '', source: '', destination: '', departure_time: '', arrival_time: '', price: '' });
      fetchDashboardData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add route');
    }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;

  const chartData = [
    { name: 'Buses', value: stats?.totalBuses || 0 },
    { name: 'Routes', value: stats?.totalRoutes || 0 },
    { name: 'Bookings', value: stats?.totalBookings || 0 }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gray-100 py-12"
    >
      <ToastContainer />
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Admin Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <motion.div whileHover={{ scale: 1.05 }} className="bg-white rounded-lg shadow-lg p-6">
            <FaBus className="text-4xl text-blue-600 mb-2" />
            <p className="text-gray-600">Total Buses</p>
            <p className="text-3xl font-bold text-blue-600">{stats?.totalBuses || 0}</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="bg-white rounded-lg shadow-lg p-6">
            <FaRoute className="text-4xl text-green-600 mb-2" />
            <p className="text-gray-600">Total Routes</p>
            <p className="text-3xl font-bold text-green-600">{stats?.totalRoutes || 0}</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="bg-white rounded-lg shadow-lg p-6">
            <FaShoppingCart className="text-4xl text-purple-600 mb-2" />
            <p className="text-gray-600">Total Bookings</p>
            <p className="text-3xl font-bold text-purple-600">{stats?.totalBookings || 0}</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="bg-white rounded-lg shadow-lg p-6">
            <FaMoneyBillWave className="text-4xl text-yellow-600 mb-2" />
            <p className="text-gray-600">Total Revenue</p>
            <p className="text-3xl font-bold text-yellow-600">₹{stats?.totalRevenue || 0}</p>
          </motion.div>
        </div>

        {/* Charts */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-12">
          <h2 className="text-2xl font-bold mb-6">Statistics</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Add Bus Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-lg shadow-lg p-6"
          >
            <h2 className="text-2xl font-bold mb-6">Add New Bus</h2>
            <form onSubmit={handleAddBus} className="space-y-4">
              <input
                type="text"
                placeholder="Bus Number"
                value={newBus.bus_number}
                onChange={(e) => setNewBus({ ...newBus, bus_number: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
              <select
                value={newBus.type}
                onChange={(e) => setNewBus({ ...newBus, type: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option>Select Bus Type</option>
                <option>AC</option>
                <option>Non-AC</option>
                <option>Sleeper</option>
                <option>Semi-Sleeper</option>
              </select>
              <input
                type="number"
                placeholder="Total Seats"
                value={newBus.total_seats}
                onChange={(e) => setNewBus({ ...newBus, total_seats: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="text"
                placeholder="Operator Name"
                value={newBus.operator}
                onChange={(e) => setNewBus({ ...newBus, operator: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition"
              >
                Add Bus
              </button>
            </form>
          </motion.div>

          {/* Add Route Form */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-lg shadow-lg p-6"
          >
            <h2 className="text-2xl font-bold mb-6">Add New Route</h2>
            <form onSubmit={handleAddRoute} className="space-y-4">
              <input
                type="number"
                placeholder="Bus ID"
                value={newRoute.bus_id}
                onChange={(e) => setNewRoute({ ...newRoute, bus_id: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                required
              />
              <input
                type="text"
                placeholder="Source City"
                value={newRoute.source}
                onChange={(e) => setNewRoute({ ...newRoute, source: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                required
              />
              <input
                type="text"
                placeholder="Destination City"
                value={newRoute.destination}
                onChange={(e) => setNewRoute({ ...newRoute, destination: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                required
              />
              <input
                type="datetime-local"
                placeholder="Departure Time"
                value={newRoute.departure_time}
                onChange={(e) => setNewRoute({ ...newRoute, departure_time: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                required
              />
              <input
                type="datetime-local"
                placeholder="Arrival Time"
                value={newRoute.arrival_time}
                onChange={(e) => setNewRoute({ ...newRoute, arrival_time: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                required
              />
              <input
                type="number"
                placeholder="Price"
                value={newRoute.price}
                onChange={(e) => setNewRoute({ ...newRoute, price: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                required
              />
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg transition"
              >
                Add Route
              </button>
            </form>
          </motion.div>
        </div>

        {/* Recent Bookings */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Recent Bookings</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2">Booking ID</th>
                  <th className="px-4 py-2">User</th>
                  <th className="px-4 py-2">Route</th>
                  <th className="px-4 py-2">Seat</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Amount</th>
                </tr>
              </thead>
              <tbody>
                {bookings.slice(0, 10).map((booking) => (
                  <tr key={booking.id} className="border-b">
                    <td className="px-4 py-2">{booking.booking_id}</td>
                    <td className="px-4 py-2">{booking.User.name}</td>
                    <td className="px-4 py-2">{booking.Route.source} → {booking.Route.destination}</td>
                    <td className="px-4 py-2">{booking.Seat.seat_number}</td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-1 rounded ${
                        booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-4 py-2">₹{booking.total_price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminDashboard;
