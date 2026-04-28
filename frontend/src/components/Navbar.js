import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaBus, FaUser, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
            <FaBus /> BusHub
          </Link>

          <div className="flex gap-6 items-center">
            <Link to="/search" className="hover:text-yellow-300 transition">
              Search Buses
            </Link>

            {user ? (
              <>
                <Link to="/bookings" className="hover:text-yellow-300 transition">
                  My Bookings
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="hover:text-yellow-300 transition">
                    Admin
                  </Link>
                )}
                <div className="flex items-center gap-3">
                  <FaUser className="text-yellow-300" />
                  <span>{user.name}</span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-3 py-1 rounded transition"
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
