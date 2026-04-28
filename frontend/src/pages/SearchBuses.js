import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { busService } from '../services/api';
import { FaSearch, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const SearchBuses = () => {
  const [formData, setFormData] = useState({
    source: '',
    destination: '',
    date: ''
  });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await busService.searchBuses(formData);
      setResults(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      {/* Search Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto px-4 py-12"
      >
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Search Buses</h1>

          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaMapMarkerAlt className="inline mr-2" /> From
              </label>
              <input
                type="text"
                name="source"
                value={formData.source}
                onChange={handleInputChange}
                placeholder="Source city"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaMapMarkerAlt className="inline mr-2" /> To
              </label>
              <input
                type="text"
                name="destination"
                value={formData.destination}
                onChange={handleInputChange}
                placeholder="Destination city"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaCalendarAlt className="inline mr-2" /> Date
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <FaSearch /> {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </form>

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 p-4 bg-red-100 text-red-700 rounded-lg"
            >
              {error}
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Results Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto px-4 pb-12"
      >
        {results.length > 0 ? (
          <div className="grid gap-6">
            {results.map((route) => (
              <motion.div
                key={route.id}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                  <div>
                    <p className="text-gray-600 text-sm">Bus Number</p>
                    <p className="text-2xl font-bold text-gray-800">{route.Bus.bus_number}</p>
                    <p className="text-sm text-gray-600">{route.Bus.type}</p>
                  </div>

                  <div>
                    <p className="text-gray-600 text-sm">Route</p>
                    <p className="font-semibold text-gray-800">{route.source}</p>
                    <p className="text-gray-600">to</p>
                    <p className="font-semibold text-gray-800">{route.destination}</p>
                  </div>

                  <div>
                    <p className="text-gray-600 text-sm">Departure</p>
                    <p className="font-semibold">{new Date(route.departure_time).toLocaleTimeString()}</p>
                    <p className="text-gray-600">Seats: {route.available_seats}</p>
                  </div>

                  <div className="text-center">
                    <p className="text-3xl font-bold text-blue-600">₹{route.price}</p>
                    <button
                      onClick={() => navigate(`/book/${route.id}`)}
                      className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          formData.source && formData.destination && formData.date && !loading && (
            <div className="text-center text-gray-600 text-lg mt-8">
              No buses found for your search
            </div>
          )
        )}
      </motion.div>
    </div>
  );
};

export default SearchBuses;
