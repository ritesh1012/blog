import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const BlogEditor = ({ isEdit = false }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState(null);

  const categories = ['Top', 'Sport', 'Religious', 'Business', 'Tech', 'Health', 'Design', 'Politics', 'Entertainment', 'Science'];

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log('Title:', title);
    console.log('Content:', content);
    console.log('Image:', image);
    console.log('Category:', category);

    if (!title.trim() || !content || content === '<p><br></p>' || !category) {
      alert('❌ Please fill in all fields including category');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    formData.append('category', category);
    if (image) {
      formData.append('image', image);
    }

    try {
      const res = await fetch('http://localhost:5000/api/blogs', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: formData
      });

      const data = await res.json();
      if (res.ok) {
        alert('✅ Blog posted successfully!');
        setTitle('');
        setContent('');
        setImage(null);
        setCategory('');
      } else {
        alert(data.message || '❌ Failed to post blog');
      }
    } catch (err) {
      alert('❌ Server error');
    }
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4">{isEdit ? 'Edit Blog' : 'Create Blog'}</h2>

      {/* Title Input */}
      <input
        type="text"
        placeholder="Blog Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border border-gray-300 p-2 mb-4 rounded"
        required
      />

      {/* Category Dropdown */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full border border-gray-300 p-2 mb-4 rounded bg-white"
        required
      >
        <option value="">Select Category</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* React Quill Editor */}
      <ReactQuill
        value={content}
        onChange={setContent}
        theme="snow"
        className="mb-4"
      />

      {/* Image Upload */}
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="mb-4"
      />

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        {isEdit ? 'Update' : 'Post'}
      </button>
    </div>
  );
};

export default BlogEditor;
