import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import BlogAPI from '../services/api';
import './BlogList.css';

function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [filterAuthor, setFilterAuthor] = useState('');

  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await BlogAPI.getAllBlogs();
      // API service now handles unwrapping, but ensure we have an array
      const blogsList = Array.isArray(data) ? data : (data?.blogs || data?.data || []);
      setBlogs(blogsList);
    } catch (err) {
      setError(err.message || 'Failed to load blogs');
      console.error('Error loading blogs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      try {
        await BlogAPI.deleteBlog(id);
        loadBlogs(); // Reload the list
      } catch (err) {
        alert(`Failed to delete blog: ${err.message}`);
      }
    }
  };

  // Filter and sort blogs
  const filteredAndSortedBlogs = blogs
    .filter(blog => {
      const matchesSearch = 
        blog.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.content?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.author?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesAuthor = !filterAuthor || 
        blog.author?.toLowerCase() === filterAuthor.toLowerCase();
      
      return matchesSearch && matchesAuthor;
    })
    .sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      if (sortBy === 'createdAt' || sortBy === 'updatedAt') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      } else {
        aValue = String(aValue || '').toLowerCase();
        bValue = String(bValue || '').toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  // Get unique authors for filter
  const uniqueAuthors = [...new Set(blogs.map(blog => blog.author).filter(Boolean))];

  if (loading) {
    return (
      <div className="blog-list-container">
        <div className="loading">Loading blogs...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="blog-list-container">
        <div className="error">
          <p>Error: {error}</p>
          <button onClick={loadBlogs}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-list-container">
      <div className="blog-list-header">
        <h1>Blog Management</h1>
        <Link to="/blogs/new" className="btn btn-primary">
          + Create New Post
        </Link>
      </div>

      <div className="blog-list-filters">
        <div className="filter-group">
          <input
            type="text"
            placeholder="Search by title, content, or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <select
            value={filterAuthor}
            onChange={(e) => setFilterAuthor(e.target.value)}
            className="filter-select"
          >
            <option value="">All Authors</option>
            {uniqueAuthors.map(author => (
              <option key={author} value={author}>{author}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="createdAt">Sort by Date</option>
            <option value="title">Sort by Title</option>
            <option value="author">Sort by Author</option>
          </select>
        </div>

        <div className="filter-group">
          <button
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            className="btn btn-secondary"
          >
            {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
          </button>
        </div>
      </div>

      {filteredAndSortedBlogs.length === 0 ? (
        <div className="empty-state">
          <p>{blogs.length === 0 ? 'No blogs found. Create your first post!' : 'No blogs match your filters.'}</p>
          {blogs.length === 0 && (
            <Link to="/blogs/new" className="btn btn-primary">
              Create First Post
            </Link>
          )}
        </div>
      ) : (
        <div className="blog-grid">
          {filteredAndSortedBlogs.map(blog => (
            <div key={blog.id} className="blog-card">
              <div className="blog-card-header">
                <h2>
                  <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
                </h2>
                <div className="blog-meta">
                  <span className="blog-author">By {blog.author}</span>
                  <span className="blog-date">
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="blog-card-content">
                <p>{blog.content?.substring(0, 150)}...</p>
              </div>
              <div className="blog-card-actions">
                <Link to={`/blogs/${blog.id}`} className="btn btn-secondary">
                  View
                </Link>
                <Link to={`/blogs/${blog.id}/edit`} className="btn btn-secondary">
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(blog.id, blog.title)}
                  className="btn btn-danger"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BlogList;

