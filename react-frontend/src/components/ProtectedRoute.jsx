import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  
  // Debug: In ra xem Token hiện tại là gì
  console.log("DEBUG - ProtectedRoute Check Token:", token);

  // Quan trọng: Phải kiểm tra token có tồn tại và không phải chuỗi "undefined" do lỗi code trước đó
  if (!token || token === "undefined") {
    console.warn("DEBUG - NO TOKEN FOUND. Redirecting to Login...");
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
