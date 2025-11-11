import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import BlogAPI from '../services/api';
import './BlogDetail.css';

function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    loadBlog();
  }, [id]);

  const loadBlog = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await BlogAPI.getBlogById(id);
      setBlog(data);
    } catch (err) {
      setError(err.message || 'Failed to load blog');
      console.error('Error loading blog:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await BlogAPI.deleteBlog(id);
      navigate('/');
    } catch (err) {
      alert(`Failed to delete blog: ${err.message}`);
      setShowDeleteConfirm(false);
    }
  };

  if (loading) {
    return (
      <div className="blog-detail-container">
        <div className="loading">Loading blog post...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="blog-detail-container">
        <div className="error">
          <p>Error: {error}</p>
          <div className="error-actions">
            <button onClick={loadBlog}>Retry</button>
            <Link to="/" className="btn btn-secondary">Back to List</Link>
          </div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="blog-detail-container">
        <div className="error">
          <p>Blog post not found</p>
          <Link to="/" className="btn btn-secondary">Back to List</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-detail-container">
      <div className="blog-detail-header">
        <Link to="/" className="back-link">← Back to List</Link>
        <div className="blog-detail-actions">
          <Link to={`/blogs/${id}/edit`} className="btn btn-primary">
            Edit
          </Link>
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="btn btn-danger"
          >
            Delete
          </button>
        </div>
      </div>

      <article className="blog-detail">
        <header className="blog-detail-title-section">
          <h1>{blog.title}</h1>
          <div className="blog-detail-meta">
            <span className="blog-author">By {blog.author}</span>
            <span className="blog-date">
              Created: {new Date(blog.createdAt).toLocaleString()}
            </span>
            {blog.updatedAt && blog.updatedAt !== blog.createdAt && (
              <span className="blog-date">
                Updated: {new Date(blog.updatedAt).toLocaleString()}
              </span>
            )}
          </div>
        </header>

        <div className="blog-detail-content">
          <p>{blog.content}</p>
        </div>
      </article>

      {showDeleteConfirm && (
        <div className="delete-confirmation-overlay">
          <div className="delete-confirmation-modal">
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete "{blog.title}"?</p>
            <p className="warning-text">This action cannot be undone.</p>
            <div className="delete-confirmation-actions">
              <button
                onClick={handleDelete}
                className="btn btn-danger"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BlogDetail;

