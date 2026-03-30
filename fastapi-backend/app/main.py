from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles # Quan trọng để phục vụ file ảnh
from app.database import engine
from app.models import models
from app.routers import auth, photos

# Khởi tạo database tables
models.Base.metadata.create_all(bind=engine)

# Khởi tạo ứng dựng FastAPI
app = FastAPI(
    title="FastAPI Photo Gallery",
    description="Backend API hoàn chỉnh: Auth, Upload & CRUD Photos",
    version="1.1.0"
)

# Cấu hình phục vụ file tĩnh (để xem được ảnh từ URL /static/uploads/...)
app.mount("/static", StaticFiles(directory="static"), name="static")

# Đăng ký routers
app.include_router(auth.router)
app.include_router(photos.router)

# Danh sách domains được phép gọi API
origins = [
    "http://localhost:5173", # Của Vite mặc định
    "http://127.0.0.1:5173",
    "http://localhost:3000", 
    "http://127.0.0.1:3000",
]

# Cấu hình Middleware CORS (Mở rộng toàn bộ để test)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Route mặc định để kiểm tra API hoạt động
@app.get("/")
def read_root():
    return {"message": "Dự án FastAPI đã sẵn sàng!"}

# Bạn sẽ include các router con sau này ở đây:
# from app.routers import user_router
# app.include_router(user_router.router, prefix="/api/v1")
