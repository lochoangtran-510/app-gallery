import os
import uuid
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import models
from app.schemas import schemas
from app.routers.auth import get_current_user

router = APIRouter(prefix="/photos", tags=["Photos"])

UPLOAD_DIR = "static/uploads"

# 1. API: TẢI ẢNH LÊN (Yêu cầu login)
@router.post("/", response_model=schemas.Photo)
async def upload_photo(
    title: str = Form(...),
    description: Optional[str] = Form(None),
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    # Kiểm tra định dạng file
    if file.content_type not in ["image/jpeg", "image/png", "image/gif"]:
        raise HTTPException(status_code=400, detail="Chỉ hỗ trợ file ảnh (jpg, png, gif)")

    # Tạo tên file duy nhất và lưu vào thư mục vật lý
    file_extension = os.path.splitext(file.filename)[1]
    unique_filename = f"{uuid.uuid4()}{file_extension}"
    file_path = os.path.join(UPLOAD_DIR, unique_filename)

    with open(file_path, "wb") as buffer:
        content = await file.read()
        buffer.write(content)

    # Lưu thông tin vào database kèm user_id của người đang tải lên
    image_url = f"/static/uploads/{unique_filename}"
    new_photo = models.Photo(
        title=title,
        description=description,
        image_url=image_url,
        user_id=current_user.id
    )
    db.add(new_photo)
    db.commit()
    db.refresh(new_photo)
    return new_photo

# 2. API: LẤY DANH SÁCH ẢNH (Chỉ lấy ảnh của chính User đó)
@router.get("/", response_model=List[schemas.Photo])
def get_user_photos(
    search: Optional[str] = None, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    # Lọc theo User đang đăng nhập
    query = db.query(models.Photo).filter(models.Photo.user_id == current_user.id)
    
    # Tìm kiếm theo tiêu đề (title) nếu có search query
    if search:
        query = query.filter(models.Photo.title.contains(search))
    
    return query.all()

# 3. API: XEM CHI TIẾT 1 ẢNH (Phải là chủ sở hữu)
@router.get("/{id}", response_model=schemas.Photo)
def get_photo_detail(
    id: int, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    photo = db.query(models.Photo).filter(
        models.Photo.id == id, 
        models.Photo.user_id == current_user.id
    ).first()
    
    if not photo:
        raise HTTPException(status_code=404, detail="Không tìm thấy ảnh hoặc bạn không có quyền xem")
    return photo

# 4. API: CẬP NHẬT TITLE VÀ DESCRIPTION (Phải là chủ sở hữu)
@router.put("/{id}", response_model=schemas.Photo)
def update_photo(
    id: int, 
    photo_update: schemas.PhotoUpdate, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    db_photo = db.query(models.Photo).filter(
        models.Photo.id == id, 
        models.Photo.user_id == current_user.id
    ).first()
    
    if not db_photo:
        raise HTTPException(status_code=404, detail="Không tìm thấy ảnh để cập nhật")

    if photo_update.title:
        db_photo.title = photo_update.title
    if photo_update.description:
        db_photo.description = photo_update.description
    
    db.commit()
    db.refresh(db_photo)
    return db_photo

# 5. API: XÓA ẢNH (Xóa DB và xóa file vật lý trên server)
@router.delete("/{id}")
def delete_photo(
    id: int, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    db_photo = db.query(models.Photo).filter(
        models.Photo.id == id, 
        models.Photo.user_id == current_user.id
    ).first()
    
    if not db_photo:
        raise HTTPException(status_code=404, detail="Không tìm thấy ảnh để xóa")

    # Xóa file vật lý khỏi thư mục static/uploads
    try:
        filename = db_photo.image_url.split("/")[-1]
        file_path = os.path.join(UPLOAD_DIR, filename)
        if os.path.exists(file_path):
            os.remove(file_path)
    except Exception as e:
        print(f"Lỗi khi xóa file: {e}")

    db.delete(db_photo)
    db.commit()
    return {"message": "Đã xóa ảnh và file vật lý thành công"}
