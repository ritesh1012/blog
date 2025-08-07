

const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: String,
  content: String,
  imageUrl: String,
  category: String, // <--- this is required
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: Date, default: Date.now },
  likes: { type: Number, default: 0 },
  comments: [
    {
      user: String,
      text: String,
    }
  ] }, { timestamps: true});

module.exports = mongoose.model('Blog', blogSchema);
