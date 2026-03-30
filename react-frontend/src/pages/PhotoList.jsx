import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const PhotoList = () => {
  const [photos, setPhotos] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploadModal, setUploadModal] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  // --- LOGIC GỌI API ---
  const fetchPhotos = async (query = '') => {
    try {
      const response = await api.get(`/photos/?search=${query}`);
      setPhotos(response.data);
    } catch (err) {
      toast.error('Không thể tải danh sách ảnh');
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchPhotos(search);
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [search]);

  // --- LOGIC UPLOAD (FormData) ---
  const [newPhoto, setNewPhoto] = useState({ title: '', description: '', file: null });
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!newPhoto.file) return toast.warning('Vui lòng chọn ảnh');

    const formData = new FormData();
    formData.append('title', newPhoto.title);
    formData.append('description', newPhoto.description || '');
    formData.append('file', newPhoto.file);

    try {
      await api.post('/photos/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Tải ảnh lên thành công!');
      setUploadModal(false);
      setNewPhoto({ title: '', description: '', file: null });
      fetchPhotos(search);
    } catch (err) {
      toast.error('Lỗi khi tải ảnh lên');
    }
  };

  // --- LOGIC SỬA & XÓA ---
  const [editData, setEditData] = useState({ title: '', description: '' });
  
  const handleUpdate = async () => {
    try {
      await api.put(`/photos/${selectedPhoto.id}`, editData);
      toast.success('Cập nhật thành công');
      setIsEditing(false);
      setSelectedPhoto({...selectedPhoto, ...editData});
      fetchPhotos(search);
    } catch (err) {
      toast.error('Lỗi khi cập nhật');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa ảnh này không?')) {
      try {
        await api.delete(`/photos/${id}`);
        toast.success('Đã xóa ảnh thành công');
        setSelectedPhoto(null);
        fetchPhotos(search);
      } catch (err) {
        toast.error('Lỗi khi xóa ảnh');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="gallery-layout">
      <header className="main-header">
        <h2 className="logo">My Gallery</h2>
        <div className="header-controls">
          <input 
            type="text" placeholder="Tìm kiếm ảnh..." className="search-input"
            value={search} onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn-upload" onClick={() => setUploadModal(true)}>+ Upload Ảnh</button>
          <button onClick={handleLogout} className="btn-logout">Đăng xuất</button>
        </div>
      </header>

      <div className="photo-grid">
        {photos.map(photo => (
          <div key={photo.id} className="photo-card" onClick={() => {
            setSelectedPhoto(photo);
            setEditData({ title: photo.title, description: photo.description });
            setIsEditing(false);
          }}>
            <div className="photo-card-image-wrap">
              <img src={`http://127.0.0.1:8000${photo.image_url}`} alt={photo.title} />
              <div className="photo-card-overlay">
                <span className="btn-view-detail">Xem chi tiết</span>
              </div>
            </div>
            <div className="photo-info">
              <h3>{photo.title}</h3>
              <p>{photo.description?.substring(0, 50)}{photo.description?.length > 50 ? '...' : ''}</p>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL UPLOAD */}
      {uploadModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="btn-close" onClick={() => setUploadModal(false)}>&times;</button>
            <h3>Tải ảnh mới</h3>
            <form onSubmit={handleUpload}>
              <div className="form-group">
                <label>Tiêu đề</label>
                <input type="text" required onChange={e => setNewPhoto({...newPhoto, title: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Mô tả</label>
                <textarea onChange={e => setNewPhoto({...newPhoto, description: e.target.value})} rows="3"></textarea>
              </div>
              <div className="form-group">
                <label>Chọn file ảnh</label>
                <input type="file" accept="image/*" required onChange={e => setNewPhoto({...newPhoto, file: e.target.files[0]})} />
              </div>
              <button type="submit" className="btn-save">Bắt đầu Upload</button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL CHI TIẾT & SỬA / XÓA */}
      {selectedPhoto && (
        <div className="modal-overlay" onClick={() => setSelectedPhoto(null)}>
          <div className="modal-content modal-content-large" onClick={e => e.stopPropagation()}>
            <button className="btn-close" onClick={() => setSelectedPhoto(null)}>&times;</button>
            <div className="modal-image-container">
              <img className="modal-image-large" src={`http://127.0.0.1:8000${selectedPhoto.image_url}`} alt={selectedPhoto.title} />
            </div>
            <div className="photo-detail-info">
              {isEditing ? (
                <div className="edit-mode-container">
                  <h3>Chỉnh sửa thông tin</h3>
                  <p className="subtitle">Cập nhật tiêu đề hoặc mô tả cho tấm ảnh của bạn.</p>
                  <div className="form-group">
                    <label>Tiêu đề</label>
                    <input type="text" value={editData.title} onChange={e => setEditData({...editData, title: e.target.value})} placeholder="Nhập tiêu đề mới..." />
                  </div>
                  <div className="form-group">
                    <label>Mô tả</label>
                    <textarea rows="6" value={editData.description} onChange={e => setEditData({...editData, description: e.target.value})} placeholder="Viết mô tả chi tiết hơn..."></textarea>
                  </div>
                  <div className="action-buttons">
                    <button className="btn-save" onClick={handleUpdate}>💾 Lưu thay đổi</button>
                    <button className="btn-logout" onClick={() => setIsEditing(false)}>Hủy bỏ</button>
                  </div>
                </div>
              ) : (
                <div className="view-mode-container">
                  <h2>{selectedPhoto.title}</h2>
                  <span className="subtitle">
                    📅 Đã tải lên vào: {new Date(selectedPhoto.uploaded_at).toLocaleString('vi-VN', {
                      day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
                    })}
                  </span>
                  
                  <div className="description-text">
                    {selectedPhoto.description || 'Tấm ảnh này hiện chưa có mô tả chi tiết. Bạn có thể thêm mô tả bằng cách nhấn vào nút "Sửa thông tin" bên dưới.'}
                  </div>
                  
                  <div className="action-buttons">
                    <button className="btn-edit" onClick={() => setIsEditing(true)}>✏️ Sửa thông tin</button>
                    <button className="btn-delete" onClick={() => handleDelete(selectedPhoto.id)}>🗑️ Xóa ảnh</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoList;
