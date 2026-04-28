import React, { useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { busService, bookingService, paymentService } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FaChair, FaCheckCircle, FaMapMarkerAlt, FaClock, FaUser, FaPhone } from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const BookingPage = () => {
  const { routeId } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [route, setRoute] = useState(null);
  const [seats, setSeats] = useState([]);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchRouteAndSeats();
  }, [routeId, user, navigate]);

  const fetchRouteAndSeats = async () => {
    try {
      const response = await busService.getBusSeats(routeId);
      setRoute(response.data.route);
      setSeats(response.data.seats || []);
    } catch (err) {
      toast.error('Failed to load route details');
      setTimeout(() => navigate('/search'), 1500);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!selectedSeat) {
      toast.error('Please select a seat');
      return;
    }

    setIsBooking(true);
    try {
      // Create booking
      const bookingResponse = await bookingService.createBooking({
        route_id: routeId,
        seat_id: selectedSeat.id
      });

      // Create payment
      await paymentService.createPayment({
        booking_id: bookingResponse.data.booking.id,
        amount: route.price,
        payment_method: 'razorpay'
      });

      toast.success('✅ Booking confirmed! Redirecting to your bookings...');
      setTimeout(() => navigate('/bookings'), 2000);
    } catch (err) {
      toast.error('❌ ' + (err.response?.data?.error || 'Booking failed'));
      setIsBooking(false);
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

  if (!route) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-lg shadow-lg p-8 text-center"
        >
          <p className="text-2xl font-bold text-gray-800 mb-4">Route not found</p>
          <button
            onClick={() => navigate('/search')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg"
          >
            Back to Search
          </button>
        </motion.div>
      </div>
    );
  }

  const bookedSeatsCount = seats.filter(s => s.is_booked).length;
  const availableSeatsCount = seats.length - bookedSeatsCount;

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
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Select Your Seat</h1>
          <p className="text-gray-600">Choose your preferred seat and complete your booking</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Booking Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            {/* Route Details Card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-lg p-8 mb-8 border-l-4 border-blue-600"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                    <FaMapMarkerAlt className="text-blue-600" /> From
                  </p>
                  <p className="text-xl font-bold text-gray-800">{route.source}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">To</p>
                  <p className="text-xl font-bold text-gray-800">{route.destination}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                    <FaClock className="text-blue-600" /> Departure
                  </p>
                  <p className="text-lg font-bold text-gray-800">
                    {new Date(route.departure_time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(route.departure_time).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Bus Number</p>
                  <p className="text-xl font-bold text-gray-800">{route.Bus.bus_number}</p>
                  <p className="text-xs text-blue-600 font-semibold">{route.Bus.type}</p>
                </div>
              </div>
            </motion.div>

            {/* Seat Info */}
            <div className="flex justify-between items-center mb-6 bg-white rounded-lg p-4 shadow">
              <div className="flex gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">{availableSeatsCount}</p>
                  <p className="text-sm text-gray-600">Available</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-red-600">{bookedSeatsCount}</p>
                  <p className="text-sm text-gray-600">Booked</p>
                </div>
              </div>
            </div>

            {/* Seat Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Seat Layout</h2>
              
              <div className="bg-gradient-to-b from-gray-100 to-gray-50 rounded-lg p-6 mb-6">
                <div className="flex justify-center items-center mb-4">
                  <span className="text-gray-600 font-semibold text-sm">FRONT OF BUS</span>
                </div>
                
                <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(5, 1fr)', maxWidth: '400px', margin: '0 auto' }}>
                  {seats.map((seat, index) => (
                    <motion.button
                      key={seat.id}
                      whileHover={!seat.is_booked ? { scale: 1.15 } : {}}
                      whileTap={!seat.is_booked ? { scale: 0.95 } : {}}
                      onClick={() => !seat.is_booked && setSelectedSeat(seat)}
                      className={`
                        relative h-12 rounded-lg font-bold text-sm transition-all duration-200 flex items-center justify-center
                        ${seat.is_booked
                          ? 'bg-gray-400 cursor-not-allowed opacity-50'
                          : selectedSeat?.id === seat.id
                          ? 'bg-gradient-to-br from-green-400 to-green-600 text-white shadow-lg scale-105'
                          : 'bg-gradient-to-br from-blue-300 to-blue-400 text-white hover:from-blue-400 hover:to-blue-500 shadow-md'
                        }
                      `}
                    >
                      <span className="flex flex-col items-center text-xs">
                        {!seat.is_booked && selectedSeat?.id === seat.id && <FaCheckCircle className="mb-1" />}
                        {seat.seat_number}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-to-br from-blue-300 to-blue-400 rounded-lg"></div>
                  <span className="text-sm text-gray-700 font-medium">Available</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-green-600 rounded-lg"></div>
                  <span className="text-sm text-gray-700 font-medium">Selected</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gray-400 rounded-lg opacity-50"></div>
                  <span className="text-sm text-gray-700 font-medium">Booked</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Sidebar - Booking Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            {/* User Info */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-lg p-6 mb-6"
            >
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <FaUser className="text-blue-600" /> Passenger Details
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600 uppercase tracking-wider">Name</p>
                  <p className="text-lg font-bold text-gray-800">{user?.name || 'Guest'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 uppercase tracking-wider">Email</p>
                  <p className="text-sm font-semibold text-gray-700 truncate">{user?.email}</p>
                </div>
              </div>
            </motion.div>

            {/* Booking Summary */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg p-6 mb-6 text-white sticky top-24"
            >
              <h3 className="text-lg font-bold mb-4">Booking Summary</h3>
              
              {selectedSeat ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  <div className="bg-white bg-opacity-20 rounded-lg p-4">
                    <p className="text-sm text-blue-100">Selected Seat</p>
                    <p className="text-3xl font-bold">{selectedSeat.seat_number}</p>
                  </div>

                  <div className="space-y-2 pt-4 border-t border-blue-400">
                    <div className="flex justify-between">
                      <span className="text-blue-100">Fare per Seat</span>
                      <span className="font-bold">₹{route.price}</span>
                    </div>
                    <div className="flex justify-between text-sm text-blue-100">
                      <span>Taxes & Fees</span>
                      <span>₹0</span>
                    </div>
                  </div>

                  <div className="bg-white bg-opacity-20 rounded-lg p-3 mt-4 border-t border-blue-400">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total Amount</span>
                      <span>₹{route.price}</span>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleBooking}
                    disabled={isBooking}
                    className="w-full mt-6 bg-white text-blue-600 font-bold py-3 px-4 rounded-lg hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
                  >
                    {isBooking ? 'Processing...' : 'Complete Booking'}
                  </motion.button>
                </motion.div>
              ) : (
                <div className="text-center py-6">
                  <FaChair className="text-4xl text-blue-200 mx-auto mb-2" />
                  <p className="text-blue-100">Select a seat to continue</p>
                </div>
              )}
            </motion.div>

            {/* Info Card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-green-50 border border-green-200 rounded-lg p-4"
            >
              <p className="text-xs text-green-700 font-semibold mb-2">ℹ️ Cancellation Policy</p>
              <p className="text-xs text-green-600">Free cancellation up to 24 hours before departure</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default BookingPage;
