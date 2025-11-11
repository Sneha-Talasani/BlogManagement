# Blog Management System - Frontend

A modern, responsive React application for managing blog posts with full CRUD functionality.

## 🎯 Features

### Core Features
- ✅ **Blog List View** - View all blog posts in a beautiful grid layout
- ✅ **Blog Detail View** - View individual blog posts with full content
- ✅ **Create/Edit Form** - Create new posts or edit existing ones with validation
- ✅ **Delete Confirmation** - Safe deletion with confirmation dialogs
- ✅ **Error Handling** - Comprehensive error states and user feedback
- ✅ **Loading States** - Smooth loading indicators

### Bonus Features
- ✅ **Search Functionality** - Search blogs by title, content, or author
- ✅ **Sort Functionality** - Sort by date, title, or author (ascending/descending)
- ✅ **Filter by Author** - Filter blog posts by specific authors
- ✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ✅ **Modern UI** - Clean, professional interface with smooth animations

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Backend API running (see Backend API section)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure API URL (optional):
   - Create a `.env` file in the root directory
   - Add: `VITE_API_BASE_URL=https://localhost:7272/api`
   - Default: `https://localhost:7272/api`
   - **Note**: If your API endpoints are at a different path (e.g., `/blogs` instead of `/api/blogs`), adjust accordingly

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🔌 Backend API Integration

This frontend expects a RESTful API with the following endpoints:

### Required Endpoints

- `GET /api/blogs` - Get all blog posts
- `GET /api/blogs/:id` - Get a single blog post by ID
- `POST /api/blogs` - Create a new blog post
- `PUT /api/blogs/:id` - Update an existing blog post
- `DELETE /api/blogs/:id` - Delete a blog post

### Expected Request/Response Format

**Create/Update Blog:**
```json
{
  "title": "Blog Title",
  "content": "Blog content here...",
  "author": "Author Name"
}
```

**Blog Response:**
```json
{
  "id": 1,
  "title": "Blog Title",
  "content": "Blog content here...",
  "author": "Author Name",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### Optional Query Parameters

- `GET /api/blogs?page=1&pageSize=10` - Pagination support
- `GET /api/blogs?author=John` - Filter by author
- `GET /api/blogs?date=2024-01-01` - Filter by date

## 📁 Project Structure

```
src/
├── components/
│   ├── BlogList.jsx       # Main blog listing page
│   ├── BlogList.css
│   ├── BlogDetail.jsx     # Single blog post view
│   ├── BlogDetail.css
│   ├── BlogForm.jsx       # Create/Edit form
│   └── BlogForm.css
├── services/
│   └── api.js             # API service layer
├── App.jsx                # Main app component with routing
├── App.css                # Global app styles
├── main.jsx               # Application entry point
└── index.css              # Global styles
```

## 🎨 Features in Detail

### Blog List View
- Grid layout with responsive cards
- Real-time search across title, content, and author
- Sort by date, title, or author
- Filter by author dropdown
- Empty state handling
- Quick action buttons (View, Edit, Delete)

### Blog Detail View
- Full blog post display
- Author and date information
- Edit and Delete actions
- Delete confirmation modal
- Back navigation

### Create/Edit Form
- Form validation (title, content, author)
- Character count display
- Error messages for invalid inputs
- Loading states during submission
- Cancel option

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🔒 Error Handling

The application includes comprehensive error handling:
- Network errors (connection issues)
- API errors (4xx, 5xx responses)
- Validation errors (form inputs)
- Not found errors (404)
- User-friendly error messages with retry options

## 🎯 Validation Rules

- **Title**: Required, minimum 3 characters
- **Content**: Required, minimum 10 characters
- **Author**: Required, minimum 2 characters

## 🚀 Deployment

1. Build the application:
```bash
npm run build
```

2. The `dist` folder contains the production-ready files

3. Deploy to your preferred hosting service (Vercel, Netlify, etc.)

4. Update the `VITE_API_BASE_URL` environment variable in your hosting platform to point to your production API

## 📝 Notes

- The API service automatically handles JSON serialization
- All dates are formatted using `toLocaleString()` for user-friendly display
- The application uses React Router for client-side routing
- All API calls include proper error handling and loading states

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the MIT License.
