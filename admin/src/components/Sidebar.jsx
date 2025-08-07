import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const navigate = useNavigate();

  // Get user info from localStorage
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/signin');
  };

  return (
    <aside className="w-64 bg-white shadow h-screen p-6 flex flex-col justify-between">
      <div>
        <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
        <nav className="flex flex-col gap-4">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? 'text-blue-600 font-semibold' : 'text-gray-700'
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/dashboard/users"
            className={({ isActive }) =>
              isActive ? 'text-blue-600 font-semibold' : 'text-gray-700'
            }
          >
            Users
          </NavLink>
          <NavLink
            to="/dashboard/blogs"
            className={({ isActive }) =>
              isActive ? 'text-blue-600 font-semibold' : 'text-gray-700'
            }
          >
            Blogs
          </NavLink>
        </nav>
      </div>

      {/* Profile + Logout at bottom */}
      <div className="mt-8">
        <div className="text-sm text-gray-600 mb-2">
          Logged in as:
          <div className="font-semibold">{user?.name || user?.email || 'User'}</div>
        </div>
        <button
          onClick={handleLogout}
          className="mt-2 text-red-600 text-sm hover:underline"
        >
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
