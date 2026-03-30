# 📸 Photo Gallery App (Full-Stack)

Chào mừng bạn đến với dự án **Photo Gallery**! Đây là một ứng dụng quản lý ảnh hoàn chỉnh cho phép người dùng đăng ký, đăng nhập, tải ảnh lên, xem chi tiết và quản lý thư viện ảnh cá nhân của mình.

---

## 🛠 Công nghệ sử dụng (Tech Stack)

*   **Backend:** [FastAPI](https://fastapi.tiangolo.com/) (Python)
*   **Frontend:** [React.js](https://reactjs.org/) + [Vite](https://vitejs.dev/)
*   **Database:** SQLite (Dễ dàng di chuyển, không cần cài server riêng)
*   **Security:** JWT (JSON Web Tokens), Passlib (Hashing mật khẩu)
*   **Styling:** Modern Vanilla CSS (Aesthetic & Premium Design)

---

## 🚀 Hướng dẫn cài đặt nhanh (Setup Guide)

Khi tải source code về máy mới tại trường, hãy làm theo các bước sau:

### 1. Yêu cầu môi trường (Prerequisites)
*   Máy đã cài sẵn **Python** (Cần bản 3.9 trở lên)
*   Máy đã cài sẵn **Node.js** (Cần bản 18 trở lên)

---

### 2. Cấu hình Backend (FastAPI)

Mở một Terminal (CMD hoặc PowerShell) và di chuyển vào thư mục dự án:

```bash
# 1. Di chuyển vào thư mục backend
cd fastapi-backend

# 2. Tạo môi trường ảo (Khuyên dùng để tránh xung đột thư viện máy trường)
python -m venv .venv

# 3. Kích hoạt môi trường ảo
# Trên Windows (PowerShell):
.\.venv\Scripts\Activate.ps1
# Trên Windows (CMD):
.\.venv\Scripts\activate.bat

# 4. Cài đặt các thư viện cần thiết
pip install -r requirements.txt

# 5. Khởi chạy Backend server
uvicorn app.main:app --reload
```
👉 *Backend sẽ chạy tại: http://127.0.0.1:8000*

---

### 3. Cấu hình Frontend (React + Vite)

Mở một Terminal **mới** (giữ Terminal backend vẫn đang chạy), sau đó:

```bash
# 1. Di chuyển vào thư mục frontend
cd react-frontend

# 2. Cài đặt tất cả dependencies (node_modules)
npm install

# 3. Khởi chạy giao diện người dùng
npm run dev
```
👉 *Frontend sẽ chạy tại: http://127.0.0.1:5173* (Thường là link này, hãy xem địa chỉ hiện trên terminal của bạn).

---

## 💡 Lưu ý quan trọng

1.  **Thư mục lưu ảnh:** Dự án đã có sẵn logic tạo thư mục `static/uploads`. Nếu máy trường gặp lỗi không hiển thị ảnh, hãy kiểm tra xem thư mục `fastapi-backend/static/uploads` đã tồn tại chưa.
2.  **Tài khoản Test:** Bạn có thể đăng ký tài khoản mới trực tiếp trên giao diện để bắt đầu sử dụng. Dữ liệu sẽ được lưu tự động vào file `sql_app.db` trong folder backend.
3.  **CORS:** Backend đã được cấu hình mở CORS cho phép các domain `localhost:5173` gọi API.

---

Chúc bạn có buổi demo thành công rực rỡ tại trường! 🌟
