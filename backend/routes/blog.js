const mongoose = require('mongoose');
const express = require('express');
const Blog = require('../models/Blog');
const auth = require('../middleware/auth');
const router = express.Router();
const multer = require('multer');
const path = require('path');


router.get('/my', auth, async (req, res) => {
  try {
    console.log('🔐 Authenticated user:', req.user);

    const userId = new mongoose.Types.ObjectId(req.user._id); // ensure valid ObjectId

    const blogs = await Blog.find({ author: userId }).sort({ createdAt: -1 });

    console.log('📄 Found blogs:', blogs.length);
    res.json(blogs);
  } catch (err) {
    console.error('❌ Error fetching user blogs:', err.stack); // full error trace
    res.status(500).json({ message: 'Server error' });
  }
});




// Multer image upload config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9) + ext;
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });


// ✅ Create a blog post
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const { title, content, category } = req.body;

    if (!title || !content || !category) {
      return res.status(400).json({ message: 'Title, content, and category are required' });
    }

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const blog = new Blog({
      title,
      content,
      category,
      author: req.user._id,
      imageUrl,
    });

    await blog.save();
    const populatedBlog = await Blog.findById(blog._id).populate('author', 'name email');

    res.status(201).json({
      message: 'Blog created successfully',
      blog: populatedBlog,
    });
  } catch (err) {
    console.error('❌ Error creating blog:', err);
    res.status(500).json({ message: 'Server error while creating blog' });
  }
});





// ✅ Get all blogs (optional category & pagination)
router.get('/', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 6;
  const category = req.query.category;

  const filter = category ? { category } : {};

  try {
    const total = await Blog.countDocuments(filter);
    const blogs = await Blog.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('author', 'name email');

    res.json({
      blogs,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    console.error('❌ Error fetching blogs:', err);
    res.status(500).json({ message: 'Server error' });
  }
});


// ✅ Get logged-in user's blogs
// ✅ Get blogs of logged-in user
router.get('/my', auth, async (req, res) => {
  try {
    console.log('User from token:', req.user);

    const blogs = await Blog.find({ author: req.user._id }).sort({ createdAt: -1 });

    if (!blogs.length) {
      return res.json({ message: 'No blogs found', blogs: [] });
    }

    res.json(blogs);
  } catch (err) {
    console.error('Error fetching user blogs:', err);
    res.status(500).json({ message: 'Server error' });
  }
});



// ✅ Update a blog
router.put('/:id', auth, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    if (blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    blog.title = req.body.title;
    blog.content = req.body.content;
    blog.category = req.body.category || blog.category;

    await blog.save();

    res.json({ message: 'Blog updated successfully', blog });
  } catch (err) {
    console.error('Error updating blog:', err);
    res.status(500).json({ message: 'Server error' });
  }
});


// ✅ Delete a blog
router.delete('/:id', auth, async (req, res) => {
  try {
    console.log('🔐 Request by user:', req.user);

    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      console.log('❌ Blog not found');
      return res.status(404).json({ message: 'Blog not found' });
    }

    console.log('✏️ Blog author:', blog.author.toString());
    console.log('🧑 Logged in user ID:', req.user._id.toString());

    if (blog.author.toString() !== req.user._id.toString()) {
      console.log('🚫 Unauthorized deletion attempt');
      return res.status(403).json({ message: 'Unauthorized' });
    }

    await blog.deleteOne(); // Or use blog.remove()
    console.log('✅ Blog deleted successfully');
    res.json({ message: 'Blog deleted successfully' });
  } catch (err) {
    console.error('❌ Error deleting blog:', err.stack);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});



// ✅ Like a blog
router.post('/:id/like', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    blog.likes += 1;
    await blog.save();
    res.json({ message: 'Blog liked', likes: blog.likes });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});


// ✅ Add a comment (requires auth)
router.post('/:id/comment', auth, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    const comment = {
      user: req.user.name,
      text: req.body.text,
      date: new Date(),
    };

    blog.comments.push(comment);
    await blog.save();

    res.json({ message: 'Comment added', comments: blog.comments });
  } catch (err) {
    console.error('Error adding comment:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ Get a single blog by ID
router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate('author', 'name email');
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});



// GET trending categories
// routes/blogs.js or wherever you define this
router.get('/trending-categories', async (req, res) => {
  try {
    console.log("📥 Request received for trending categories");
    const trending = await Blog.aggregate([
      { $match: { category: { $exists: true, $ne: null } } },
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);
    console.log("✅ Trending categories result:", trending);
    res.json(trending);
  } catch (err) {
    console.error('🔥 Aggregation error:', err);  // 👈 This prints to terminal
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
