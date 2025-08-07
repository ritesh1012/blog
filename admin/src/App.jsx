import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import SignIn from './pages/SignIn';
import Dashboard from './pages/Dashboard';
import Blogs from './pages/Blogs';
import Users from './pages/Users';
import SingleBlog from './pages/SingleBlog';

function App() {
  const isAuth = !!localStorage.getItem('token'); // check if user is logged in

  return (
    <Routes>
      {/* Login Page */}
      <Route path="/" element={<SignIn />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/blog/:id" element={<SingleBlog />} />

      {/* Protected Dashboard Routes */}
      <Route
        path="/dashboard/*"
        element={isAuth ? <Dashboard /> : <Navigate to="/signin" />}
      >
        <Route path="users" element={<Users />} />
        <Route path="blogs" element={<Blogs />} />
      </Route>

      {/* Catch-All Fallback */}
      <Route path="*" element={<Navigate to="/signin" />} />
    </Routes>
  );
}

export default App;
