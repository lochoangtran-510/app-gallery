import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.post('/auth/register', { username, email, password });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.detail || 'Đăng ký thất bại. Email hoặc tài khoản có thể đã được sử dụng!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleRegister}>
        <h2>Tham gia cộng đồng!</h2>
        <p className="subtitle">Bắt đầu lưu trữ những khoảnh khắc tuyệt vời của bạn ngay sau 30 giây.</p>
        
        {error && <div className="error-message">{error}</div>}
        
        <div className="form-group">
          <label>Tên tài khoản</label>
          <input 
            type="text" 
            placeholder="Tên bạn muốn hiển thị"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required 
          />
        </div>

        <div className="form-group">
          <label>Địa chỉ Email</label>
          <input 
            type="email" 
            placeholder="example@mail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Mật khẩu</label>
          <input 
            type="password" 
            placeholder="Mật khẩu tối thiểu 6 ký tự"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
        </div>
        
        <button type="submit" className="btn-auth" disabled={loading}>
          {loading ? 'Đang tạo tài khoản...' : 'Đăng ký tài khoản'}
        </button>
        
        <div className="footer-link">
          Bạn đã có tài khoản rồi? <Link to="/login">Đăng nhập</Link>
        </div>
      </form>
    </div>
  );
};

export default Register;
