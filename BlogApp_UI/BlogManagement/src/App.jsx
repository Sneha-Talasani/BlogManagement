import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import BlogList from './components/BlogList';
import BlogDetail from './components/BlogDetail';
import BlogForm from './components/BlogForm';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route path="/blogs" element={<Navigate to="/" replace />} />
          <Route path="/blogs/new" element={<BlogForm />} />
          <Route path="/blogs/:id" element={<BlogDetail />} />
          <Route path="/blogs/:id/edit" element={<BlogForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
