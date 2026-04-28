import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBus, FaSearch, FaCheckCircle, FaDownload } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen flex items-center justify-center px-4"
      >
        <div className="max-w-4xl mx-auto text-center text-white">
          <motion.h1
            className="text-5xl md:text-6xl font-bold mb-6 flex items-center justify-center gap-4"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          >
            <FaBus className="text-yellow-300" /> Welcome to BusHub
          </motion.h1>

          <p className="text-xl md:text-2xl mb-12 text-gray-100">
            Book your bus tickets online and travel with ease
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <Link
              to="/search"
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-lg transition transform hover:scale-105 flex items-center justify-center gap-2 text-lg"
            >
              <FaSearch /> Search Buses
            </Link>
            <Link
              to="/register"
              className="bg-white hover:bg-gray-100 text-blue-600 font-bold py-4 px-8 rounded-lg transition transform hover:scale-105 text-lg"
            >
              Get Started
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-20 bg-white"
      >
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Why Choose BusHub?</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-lg shadow-lg text-center"
            >
              <FaSearch className="text-5xl text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">Easy Search</h3>
              <p className="text-gray-700">Find and book buses to your destination quickly and easily</p>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-lg shadow-lg text-center"
            >
              <FaCheckCircle className="text-5xl text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">Instant Confirmation</h3>
              <p className="text-gray-700">Get instant booking confirmation and seat selection</p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-lg shadow-lg text-center"
            >
              <FaDownload className="text-5xl text-purple-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">E-Ticket</h3>
              <p className="text-gray-700">Download your e-ticket directly as PDF for quick access</p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-20 bg-gray-900 text-white"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <motion.div whileHover={{ scale: 1.1 }}>
              <p className="text-5xl font-bold text-blue-400 mb-2">500+</p>
              <p className="text-lg">Buses</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }}>
              <p className="text-5xl font-bold text-green-400 mb-2">50+</p>
              <p className="text-lg">Cities</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }}>
              <p className="text-5xl font-bold text-yellow-400 mb-2">100K+</p>
              <p className="text-lg">Happy Customers</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }}>
              <p className="text-5xl font-bold text-purple-400 mb-2">24/7</p>
              <p className="text-lg">Customer Support</p>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;
