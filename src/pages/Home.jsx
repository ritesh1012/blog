import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from "react-router-dom";

const categories = ["Top", "Sport", "Religious", "Business", "Tech", "Health", "Design", "Politics", "Entertainment", "Science"];
const stripHtml = (html) => {
  const div = document.createElement('div');
  div.innerHTML = html;
  return div.textContent || div.innerText || '';
};

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('');
  const categoryRef = useRef(null);
  const [trendingBlogs, setTrendingBlogs] = useState([]);
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const categoryParam = selectedCategory ? `&category=${selectedCategory}` : '';
        const res = await axios.get(`http://localhost:5000/api/blogs?page=${page}&limit=6${categoryParam}`);
        setBlogs(res.data.blogs || []);
        setTotalPages(res.data.totalPages);
      } catch (err) {
        console.error('Error fetching blogs:', err);
      }
    };
    fetchBlogs();
  }, [page, selectedCategory]);

  useEffect(() => {
  const fetchTrending = async () => {
    try {
      // You could also first get trending categories then fetch blogs from each
      const res = await axios.get('http://localhost:5000/api/blogs/trending-categories');
      const topCategory = res.data[0]?._id;
      if (topCategory) {
        const blogsRes = await axios.get(`http://localhost:5000/api/blogs/category/${topCategory}`);
        setTrendingBlogs(blogsRes.data);
      }
    } catch (err) {
      console.error('Failed to fetch trending category blogs:', err);
    }
  };
  fetchTrending();
}, []);
  const handleLike = async (id) => {
    try {
      await axios.post(`http://localhost:5000/api/blogs/${id}/like`);
      setBlogs((prev) =>
        prev.map((blog) =>
          blog._id === id ? { ...blog, likes: (blog.likes || 0) + 1 } : blog
        )
      );
    } catch (err) {
      console.error('Error liking blog:', err);
    }
  };

  const handleComment = async (id, text) => {
    if (!text.trim()) return;
    try {
      await axios.post(`http://localhost:5000/api/blogs/${id}/comment`, { text });
      setBlogs((prev) =>
        prev.map((blog) =>
          blog._id === id
            ? {
                ...blog,
                comments: [...(blog.comments || []), { user: 'You', text }],
              }
            : blog
        )
      );
    } catch (err) {
      console.error('Error commenting:', err);
    }
  };

  const scrollCategories = (direction) => {
    if (categoryRef.current) {
      categoryRef.current.scrollBy({
        left: direction === 'left' ? -200 : 200,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white font-sans">
      {/* Header */}
      <header className="bg-[#121212] py-6 px-4 text-center border-b border-gray-700">
        <h1 className="text-4xl font-bold text-green-400">VichaarDhara</h1>
        <p className="text-gray-400 mt-1 text-sm">Stream of thoughts</p>
      </header>

      {/* Main Layout */}
      <div className="md:flex max-w-7xl mx-auto px-4 py-8 space-x-6">
        {/* Blog Section */}
        <div className="md:w-2/3">
          <h2 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2">WHAT'S NEW</h2>

          {/* Category Scroll */}
          <div className="relative mb-6">
            <button
              onClick={() => scrollCategories('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black bg-opacity-50 hover:bg-opacity-70 p-2 rounded-full"
            >
              <ChevronLeft className="text-white" size={20} />
            </button>

            <div
              ref={categoryRef}
              className="flex overflow-x-auto no-scrollbar space-x-4 px-10 py-2 bg-[#2a2a2a] rounded"
            >
              <button
                onClick={() => {
                  setSelectedCategory('');
                  setPage(1);
                }}
                className={`whitespace-nowrap px-4 py-1 rounded-full text-sm font-medium ${
                  selectedCategory === '' ? 'bg-green-700' : 'bg-green-600 hover:bg-green-700'
                }`}
              >
                All
              </button>
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setPage(1);
                  }}
                  className={`whitespace-nowrap px-4 py-1 rounded-full text-sm font-medium ${
                    selectedCategory === cat ? 'bg-green-700' : 'bg-green-600 hover:bg-green-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              onClick={() => scrollCategories('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black bg-opacity-50 hover:bg-opacity-70 p-2 rounded-full"
            >
              <ChevronRight className="text-white" size={20} />
            </button>
          </div>

          {/* Blog Cards */}
          <div className="space-y-8">
            {Array.isArray(blogs) && blogs.length > 0 ? (
              blogs.map((blog) => (
                <div
                  key={blog._id}
                  className="bg-[#2a2a2a] rounded-md shadow hover:shadow-lg overflow-hidden"
                >
                  <img
                    src={`http://localhost:5000${blog.imageUrl}`}
                    alt={blog.title}
                    className="w-full h-52 object-cover"
                  />
                  <div className="p-4">
                    <p className="text-sm text-gray-400">
                      {new Date(blog.date).toDateString()} ·{' '}
                      {(blog.comments || []).length} comments · {blog.likes || 0} likes
                    </p>
                    <h3 className="text-xl font-semibold mt-1">{blog.title}</h3>
                    <p className="text-gray-300 mt-2 text-sm">
                      {stripHtml(blog.content).slice(0, 200)}...
                       <Link to={`/blog/${blog._id}`} className="text-green-400 ml-1 hover:underline">
                        Read more ➞
                      </Link>
                    </p>
                    {/* <a
                      href={`/blog/${blog._id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-400 text-sm mt-1 inline-block hover:underline"
                    >
                      Read more →
                    </a> */}

                    <button
                      onClick={() => handleLike(blog._id)}
                      className="mt-3 text-sm text-green-400 hover:underline"
                    >
                      ❤️ Like
                    </button>

                    <div className="mt-3">
                      <input
                        type="text"
                        placeholder="Write a comment..."
                        className="bg-[#1a1a1a] text-white border border-gray-600 rounded px-2 py-1 text-sm w-full"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            handleComment(blog._id, e.target.value);
                            e.target.value = '';
                          }
                        }}
                      />
                    </div>

                    {(blog.comments || []).slice(-2).map((comment, idx) => (
                      <p key={idx} className="text-gray-400 text-xs mt-1">
                        <span className="text-green-400">{comment.user}</span>: {comment.text}
                      </p>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-400">No blogs found.</p>
            )}
          </div>

          {/* Pagination Controls */}
          <div className="flex justify-center items-center mt-8 space-x-2">
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page === 1}
              className="px-3 py-1 rounded bg-gray-700 text-white hover:bg-gray-600 disabled:opacity-40"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 rounded ${
                  page === i + 1 ? 'bg-green-500' : 'bg-gray-600'
                } text-white`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={page === totalPages}
              className="px-3 py-1 rounded bg-gray-700 text-white hover:bg-gray-600 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="md:w-1/3 mt-8 md:mt-0 space-y-4">
  <h3 className="text-lg font-semibold border-b border-gray-700 pb-2">Trending in "{trendingBlogs[0]?.category || '...' }"</h3>
  
  {trendingBlogs.length > 0 ? (
    trendingBlogs.map((blog) => (
      <div key={blog._id} className="bg-[#2a2a2a] rounded p-2">
        <img
          src={blog.imageUrl}
          alt={blog.title}
          className="w-full h-32 object-cover rounded mb-2"
        />
        <p className="text-white text-sm font-semibold">{blog.title}</p>
        <p className="text-gray-400 text-xs">{new Date(blog.date).toDateString()}</p>
      </div>
    ))
  ) : (
    <p className="text-gray-400 text-sm">No trending blogs found.</p>
  )}
</div>

      </div>
    </div>
  );
};

export default Home;
