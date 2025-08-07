import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const isLoggedIn = localStorage.getItem('token');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/'); // Redirect to home after logout
  };

  return (
    <nav className="bg-white shadow px-4 py-3 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-indigo-600">VichaarDhara</Link>

      <div className="space-x-4 flex items-center">
        {isLoggedIn ? (
          <>
            <Link to="/create" className="text-gray-700 hover:text-indigo-600">Create</Link>
            <Link to="/profile" className="text-gray-700 hover:text-indigo-600">Profile</Link>
            <Link to="/dashboard" className="text-gray-700 hover:text-indigo-600">Dashboard</Link>
            <button
              onClick={handleLogout}
              className="ml-2 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="text-gray-700 hover:text-indigo-600">Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
