// API Base URL - Update this if your backend uses a different path
// Common configurations:
// - If endpoints are at /api/blogs: 'https://localhost:7272/api'
// - If endpoints are at /blogs: 'https://localhost:7272'
// Check your Swagger docs to confirm the exact path
// 
// For development, you can also use the Vite proxy (see vite.config.js)
// which allows using relative paths like '/api' or '/blogs'
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 
  (import.meta.env.DEV ? '/api' : 'https://localhost:7272/api');

/**
 * API service for blog management
 * Handles all CRUD operations with the backend
 */
class BlogAPI {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      // Check if response is HTML (error page) instead of JSON
      const contentType = response.headers.get('content-type');
      const isHTML = contentType && contentType.includes('text/html');
      
      if (isHTML) {
        const text = await response.text();
        console.error('Received HTML instead of JSON:', text.substring(0, 200));
        throw new Error(
          `Server returned HTML instead of JSON. This usually means:\n` +
          `1. The API endpoint path is incorrect (check if it's /api/blogs or /blogs)\n` +
          `2. CORS is not configured on the backend\n` +
          `3. SSL certificate issue (try accepting the certificate in browser)\n` +
          `\nTried to access: ${url}\n` +
          `Status: ${response.status} ${response.statusText}`
        );
      }
      
      if (!response.ok) {
        // Try to parse error as JSON, fallback to text
        let errorData;
        try {
          const text = await response.text();
          errorData = text ? JSON.parse(text) : { message: response.statusText };
        } catch {
          errorData = { message: response.statusText };
        }
        throw new Error(
          errorData.message || 
          errorData.error || 
          `HTTP error! status: ${response.status} ${response.statusText}`
        );
      }

      // Handle 204 No Content responses
      if (response.status === 204) {
        return null;
      }

      // Parse JSON response
      const text = await response.text();
      if (!text) {
        return null;
      }
      
      try {
        const jsonData = JSON.parse(text);
        
        // Handle wrapped response structure: { success: true, data: {...} or [...] }
        if (jsonData && typeof jsonData === 'object' && 'data' in jsonData) {
          // Return the data field if response is wrapped (works for both objects and arrays)
          return jsonData.data;
        }
        
        return jsonData;
      } catch (parseError) {
        console.error('Failed to parse JSON response:', text.substring(0, 200));
        throw new Error(
          `Invalid JSON response from server. Received: ${text.substring(0, 100)}...\n` +
          `URL: ${url}`
        );
      }
    } catch (error) {
      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        throw new Error(
          `Unable to connect to the server at ${url}.\n` +
          `Please check:\n` +
          `1. Is the backend running on https://localhost:7272?\n` +
          `2. Is CORS enabled on the backend?\n` +
          `3. Have you accepted the SSL certificate in your browser?`
        );
      }
      // Re-throw our custom errors
      if (error.message.includes('Server returned HTML') || 
          error.message.includes('Invalid JSON response')) {
        throw error;
      }
      // Wrap other errors
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }

  // Get all blog posts
  async getAllBlogs(params = {}) {
    const queryParams = new URLSearchParams();
    
    if (params.page) queryParams.append('page', params.page);
    if (params.pageSize) queryParams.append('pageSize', params.pageSize);
    if (params.author) queryParams.append('author', params.author);
    if (params.date) queryParams.append('date', params.date);

    const queryString = queryParams.toString();
    // Try /Blogs (capital B) first, fallback to /blogs if needed
    const endpoint = `/Blogs${queryString ? `?${queryString}` : ''}`;
    
    const result = await this.request(endpoint);
    // API service already unwraps { success: true, data: [...] } structure
    // Return the result (should be an array or paginated object)
    return result;
  }

  // Get a single blog post by ID
  async getBlogById(id) {
    // Try /Blogs (capital B) first, fallback to /blogs if needed
    return this.request(`/Blogs/${id}`);
  }

  // Create a new blog post
  async createBlog(blogData) {
    // Try /Blogs (capital B) first, fallback to /blogs if needed
    const result = await this.request('/Blogs', {
      method: 'POST',
      body: JSON.stringify(blogData),
    });
    return result;
  }

  // Update an existing blog post
  async updateBlog(id, blogData) {
    // Try /Blogs (capital B) first, fallback to /blogs if needed
    return this.request(`/Blogs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(blogData),
    });
  }

  // Delete a blog post
  async deleteBlog(id) {
    // Try /Blogs (capital B) first, fallback to /blogs if needed
    return this.request(`/Blogs/${id}`, {
      method: 'DELETE',
    });
  }
}

export default new BlogAPI();

