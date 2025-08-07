import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import axios from 'axios';

const Dashboard = () => {
  const location = useLocation();
  const isDashboardOnly = location.pathname === '/dashboard';

  // State for dynamic data
  const [totalBlogs, setTotalBlogs] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [blogsToday, setBlogsToday] = useState(0);
  const [trendingCategory, setTrendingCategory] = useState('');
  const [blogOfTheWeek, setBlogOfTheWeek] = useState(null);

  // Fetch dashboard stats
  const fetchDashboardStats = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/dashboard/stats');
      const data = res.data;

      setTotalBlogs(data.totalBlogs || 0);
      setTotalUsers(data.totalUsers || 0);
      setBlogsToday(data.blogsToday || 0);
      setTrendingCategory(data.trendingCategory || 'N/A');
      setBlogOfTheWeek(data.blogOfTheWeek || null);
    } catch (err) {
      console.error('Failed to fetch dashboard stats:', err);
    }
  };

  // Run on mount and when location changes to /dashboard
  useEffect(() => {
    if (isDashboardOnly) {
      fetchDashboardStats();
    }
  }, [location]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <main className="flex-1 p-6">
        {isDashboardOnly && (
          <>
            <h1 className="text-2xl font-bold mb-4">Dashboard Overview</h1>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-4 rounded shadow">
                <h2 className="text-lg font-semibold">Total Blogs</h2>
                <p className="text-2xl">{totalBlogs}</p>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <h2 className="text-lg font-semibold">Total Users</h2>
                <p className="text-2xl">{totalUsers}</p>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <h2 className="text-lg font-semibold">Blogs Today</h2>
                <p className="text-2xl">{blogsToday}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded shadow">
                <h2 className="text-lg font-semibold">🔥 Trending Category</h2>
                <p>{trendingCategory}</p>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <h2 className="text-lg font-semibold">🏆 Blog of the Week</h2>
                {blogOfTheWeek ? (
                  <>
                    <p><strong>{blogOfTheWeek.title}</strong></p>
                    <p className="text-sm text-gray-500">by {blogOfTheWeek.author || 'Unknown'}</p>
                  </>
                ) : (
                  <p>No blog selected</p>
                )}
              </div>
            </div>
          </>
        )}

        {/* Nested routes (Users, Blogs, etc.) */}
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;
