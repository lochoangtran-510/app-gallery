import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './pages/Login';
import Register from './pages/Register';
import PhotoList from './pages/PhotoList';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <ToastContainer position="top-right" autoClose={3000} />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route 
            path="/photos" 
            element={
              <ProtectedRoute>
                <PhotoList />
              </ProtectedRoute>
            } 
          />
          <Route path="*" element={<Navigate to="/photos" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
