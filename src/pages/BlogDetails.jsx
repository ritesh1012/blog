import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import moment from 'moment';
import DOMPurify from 'dompurify';

const BlogDetails = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/blogs/${id}`);
        setBlog(res.data);
      } catch (err) {
        console.error('Error fetching blog:', err);
      }
    };

    fetchBlog();
  }, [id]);

  if (!blog) return <div className="text-center mt-10 text-gray-500">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 mt-6 bg-white rounded-lg shadow-md">
      {/* Blog Image */}
      {blog.imageUrl && (
        <img
          src={`http://localhost:5000${blog.imageUrl}`}
          alt="Blog"
          className="w-full h-auto rounded-md mb-6"
        />
      )}

      {/* Blog Title */}
      <h1 className="text-3xl font-bold text-gray-800 mb-2">{blog.title}</h1>

      {/* Blog Meta */}
      <div className="text-sm text-gray-500 mb-4">
        {moment(blog.date).format('ddd MMM DD YYYY')} · {blog.likes || 0} Likes
      </div>

      {/* Blog Content (rendered as HTML) */}
      <div
        className="prose prose-lg text-gray-700 max-w-none"
        dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(blog.content) }}
      />
    </div>
  );
};

export default BlogDetails;
