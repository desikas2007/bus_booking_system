import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { bookingService } from '../services/api';
import { motion } from 'framer-motion';
import { FaTicketAlt, FaTimesCircle, FaDownload, FaBus, FaMapMarkerAlt, FaClock, FaCheckCircle } from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const MyBookings = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [downloadingId, setDownloadingId] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await bookingService.getUserBookings();
      setBookings(response.data || []);
    } catch (err) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    
    setCancellingId(bookingId);
    try {
      await bookingService.cancelBooking(bookingId);
      toast.success('✅ Booking cancelled successfully');
      fetchBookings();
    } catch (err) {
      toast.error('❌ ' + (err.response?.data?.error || 'Cancellation failed'));
    } finally {
      setCancellingId(null);
    }
  };

  const handleDownloadTicket = async (bookingId) => {
    setDownloadingId(bookingId);
    try {
      const response = await bookingService.generateTicket(bookingId);
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `BusTicket_${bookingId}.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success('✅ Ticket downloaded successfully');
    } catch (err) {
      console.error('Download error:', err);
      toast.error('❌ Failed to download ticket');
    } finally {
      setDownloadingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}>
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full"></div>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-blue-100 py-12 px-4"
    >
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-2">My Bookings</h1>
          <p className="text-gray-600">View, manage, and download your bus tickets</p>
        </motion.div>

        {bookings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-lg p-12 text-center"
          >
            <FaTicketAlt className="text-6xl text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Bookings Yet</h2>
            <p className="text-gray-600 mb-6">You haven't made any bus bookings yet. Start your journey today!</p>
            <a
              href="/search"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition"
            >
              Search Buses
            </a>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking, index) => (
              <motion.div
                key={booking.id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border-l-4 border-blue-600 hover:shadow-xl transition-shadow"
              >
                {/* Status Bar */}
                <div className={`px-6 py-3 ${
                  booking.status === 'confirmed' ? 'bg-green-50 border-b border-green-200' :
                  booking.status === 'cancelled' ? 'bg-red-50 border-b border-red-200' :
                  'bg-yellow-50 border-b border-yellow-200'
                }`}>
                  <div className="flex items-center gap-2">
                    {booking.status === 'confirmed' ? (
                      <>
                        <FaCheckCircle className="text-green-600" />
                        <span className="font-bold text-green-800">Confirmed</span>
                      </>
                    ) : booking.status === 'cancelled' ? (
                      <>
                        <FaTimesCircle className="text-red-600" />
                        <span className="font-bold text-red-800">Cancelled</span>
                      </>
                    ) : (
                      <>
                        <FaTicketAlt className="text-yellow-600" />
                        <span className="font-bold text-yellow-800">Pending</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Main Content */}
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    {/* Booking ID */}
                    <div>
                      <p className="text-xs text-gray-600 uppercase tracking-wider mb-2">Booking ID</p>
                      <p className="text-xl font-bold text-gray-800">#{booking.booking_id || booking.id}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(booking.booking_date).toLocaleDateString()}
                      </p>
                    </div>

                    {/* Route */}
                    <div>
                      <p className="text-xs text-gray-600 uppercase tracking-wider mb-2 flex items-center gap-2">
                        <FaMapMarkerAlt className="text-blue-600" /> Route
                      </p>
                      <p className="text-lg font-bold text-gray-800">
                        {booking.Route.source}
                      </p>
                      <p className="text-xs text-gray-600 my-1">to</p>
                      <p className="text-lg font-bold text-gray-800">
                        {booking.Route.destination}
                      </p>
                    </div>

                    {/* Bus & Seat */}
                    <div>
                      <p className="text-xs text-gray-600 uppercase tracking-wider mb-2 flex items-center gap-2">
                        <FaBus className="text-blue-600" /> Bus Details
                      </p>
                      <p className="text-lg font-bold text-gray-800">{booking.Route.Bus.bus_number}</p>
                      <p className="text-sm text-gray-600">
                        <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-semibold mt-1">
                          Seat {booking.Seat.seat_number}
                        </span>
                      </p>
                    </div>

                    {/* Departure */}
                    <div>
                      <p className="text-xs text-gray-600 uppercase tracking-wider mb-2 flex items-center gap-2">
                        <FaClock className="text-blue-600" /> Departure
                      </p>
                      <p className="text-lg font-bold text-gray-800">
                        {new Date(booking.Route.departure_time).toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(booking.Route.departure_time).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-200 my-6"></div>

                  {/* Footer */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    {/* Price */}
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Total Price</p>
                      <p className="text-2xl font-bold text-blue-600">₹{booking.total_price}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 w-full sm:w-auto">
                      {booking.status !== 'cancelled' && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleDownloadTicket(booking.id || booking.booking_id)}
                          disabled={downloadingId === booking.id}
                          className="flex-1 sm:flex-none bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 text-white font-bold py-2 px-6 rounded-lg transition flex items-center justify-center gap-2 shadow-md"
                        >
                          <FaDownload />
                          {downloadingId === booking.id ? 'Downloading...' : 'Download Ticket'}
                        </motion.button>
                      )}

                      {booking.status !== 'cancelled' && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleCancel(booking.id || booking.booking_id)}
                          disabled={cancellingId === booking.id}
                          className="flex-1 sm:flex-none bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:opacity-50 text-white font-bold py-2 px-6 rounded-lg transition flex items-center justify-center gap-2 shadow-md"
                        >
                          <FaTimesCircle />
                          {cancellingId === booking.id ? 'Cancelling...' : 'Cancel'}
                        </motion.button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default MyBookings;
