import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('username', username);
      formData.append('password', password);

      const response = await api.post('/auth/token', formData);
      localStorage.setItem('token', response.data.access_token);
      navigate('/photos');
    } catch (err) {
      setError(err.response?.data?.detail || 'Đăng nhập không thành công. Vui lòng kiểm tra lại!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleLogin}>
        <h2>Chào mừng trở lại!</h2>
        <p className="subtitle">Vui lòng đăng nhập để quản lý thư viện ảnh của bạn.</p>
        
        {error && <div className="error-message">{error}</div>}
        
        <div className="form-group">
          <label>Tên đăng nhập</label>
          <input 
            type="text" 
            placeholder="Ví dụ: myusername"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Mật khẩu</label>
          <input 
            type="password" 
            placeholder="Nhập mật khẩu của bạn"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
        </div>
        
        <button type="submit" className="btn-auth" disabled={loading}>
          {loading ? 'Đang xác thực...' : 'Đăng nhập ngay'}
        </button>
        
        <div className="footer-link">
          Chưa có tài khoản? <Link to="/register">Tạo tài khoản mới</Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
