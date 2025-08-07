import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const SingleBlog = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/blogs/${id}`);
        const data = await res.json();
        console.log("Fetched blog:", data); // 👈 for debugging
        setBlog(data); // 👈 fix applied here
      } catch (err) {
        console.error('Failed to load blog:', err);
        setError('Failed to load blog. Please try again.');
      }
    };

    fetchBlog();
  }, [id]);

  if (error) return <div className="p-6 text-red-600">{error}</div>;
  if (!blog) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">{blog.title}</h1>
      <p className="text-sm text-gray-600 mb-4">
        By {blog.author?.name || 'Unknown'} in {blog.category} on{' '}
        {new Date(blog.createdAt).toLocaleDateString()}
      </p>
      <img src={`http://localhost:5000${blog.imageUrl}`} alt="Blog" className="mb-4 rounded" />
      <div
        className="text-lg prose prose-blue"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />
    </div>
  );
};

export default SingleBlog;
