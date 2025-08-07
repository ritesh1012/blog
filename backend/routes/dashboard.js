// File: routes/dashboard.js
const express = require('express');
const Blog = require('../models/Blog');
const User = require('../models/User');

const router = express.Router();

router.get('/stats', async (req, res) => {
  try {
    const totalBlogs = await Blog.countDocuments();
    const totalUsers = await User.countDocuments();

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayBlogs = await Blog.countDocuments({ createdAt: { $gte: today } });

    const trending = await Blog.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);

    const blogOfWeek = await Blog.findOne().sort({ likes: -1 }).limit(1);

    res.json({
      totalBlogs,
      totalUsers,
      todayBlogs,
      trendingCategory: trending[0]?._id || 'N/A',
      blogOfWeek: blogOfWeek ? {
        title: blogOfWeek.title,
        author: blogOfWeek.authorName || 'Unknown'
      } : null
    });
  } catch (err) {
    res.status(500).json({ message: 'Dashboard stats error', error: err.message });
  }
});

module.exports = router;
