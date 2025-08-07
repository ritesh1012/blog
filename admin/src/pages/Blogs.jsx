import React, { useEffect, useState } from 'react';

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(1); // Pagination
  const [totalPages, setTotalPages] = useState(1);
  const limit = 5; // Blogs per page

  // Fetch blogs with pagination
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/blogs?page=${page}&limit=${limit}`);
        const data = await res.json();

        // Adjust according to your API structure
        setBlogs(Array.isArray(data.blogs) ? data.blogs : data);
        setTotalPages(data.totalPages || 1);
      } catch (error) {
        console.error('Error fetching blogs:', error);
      }
    };

    fetchBlogs();
  }, [page]);

  // Delete a blog
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/blogs/${id}`, {
        method: 'DELETE',
         headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`, // ✅ SEND TOKEN
      },
      });

      if (res.ok) {
        setBlogs((prev) => prev.filter((blog) => blog._id !== id));
        alert('Blog deleted successfully');
      } else {
         const data = await res.json(); // ✅ Show server error
        alert(`Failed to delete blog: ${data.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error deleting blog:', error);
    }
  };

  // Change page
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Blogs</h1>

      {blogs.length === 0 ? (
        <p className="text-gray-600">No blogs found.</p>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200 rounded shadow">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-2 px-4 border-b text-left">#</th>
                  <th className="py-2 px-4 border-b text-left">Title</th>
                  <th className="py-2 px-4 border-b text-left">Category</th>
                  <th className="py-2 px-4 border-b text-left">Author</th>
                  <th className="py-2 px-4 border-b text-left">Likes</th>
                  <th className="py-2 px-4 border-b text-left">Comments</th>
                  <th className="py-2 px-4 border-b text-left">Date</th>
                  <th className="py-2 px-4 border-b text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {blogs.map((blog, index) => (
                  <tr key={blog._id} className="hover:bg-gray-50">
                    <td className="py-2 px-4 border-b">{(page - 1) * limit + index + 1}</td>
                    <td className="py-2 px-4 border-b">{blog.title}</td>
                    <td className="py-2 px-4 border-b">{blog.category}</td>
                    <td className="py-2 px-4 border-b">{blog.author?.name || 'Unknown'}</td>
                    <td className="py-2 px-4 border-b">❤️ {blog.likes || 0}</td>
                    <td className="py-2 px-4 border-b">💬 {blog.comments?.length || 0}</td>
                    <td className="py-2 px-4 border-b">
                      {blog.createdAt
                        ? new Date(blog.createdAt).toLocaleString('en-IN', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                        })
                        : 'N/A'}
                    </td>
                    <td className="py-2 px-4 border-b space-x-3">
                      <button
                        onClick={() => handleDelete(blog._id)}
                        className="text-red-500 hover:underline"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() =>
                          window.open(`http://localhost:5173/blog/${blog._id}`, '_blank')
                        }
                        className="text-blue-500 hover:underline"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          <div className="mt-4 flex items-center justify-center gap-4">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className="px-4 py-1 border rounded bg-gray-100 disabled:opacity-50"
            >
              Prev
            </button>
            <span className="text-sm text-gray-600">Page {page} of {totalPages}</span>
            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === totalPages}
              className="px-4 py-1 border rounded bg-gray-100 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Blogs;
