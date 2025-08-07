import React, { useEffect, useState } from 'react';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/auth/profile', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (res.ok) {
        setUser(data);
      } else {
        alert(data.message || '❌ Failed to fetch profile');
      }
    } catch (err) {
      alert('❌ Server error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) return <div className="text-center mt-10 text-gray-600">Loading...</div>;
  if (!user) return <div className="text-center mt-10 text-red-500">No user found</div>;

  return (
    <div className="max-w-2xl mx-auto p-6 mt-10 bg-white rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-center text-indigo-700">User Profile</h2>
      <div className="space-y-4 text-lg text-gray-800">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Gender:</strong> {user.gender}</p>
        <p><strong>Bio:</strong> {user.bio || 'No bio provided'}</p>
      </div>
    </div>
  );
};

export default Profile;
