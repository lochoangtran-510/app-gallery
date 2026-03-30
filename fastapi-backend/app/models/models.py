from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False) # Lưu hash thay vì text

    # Quan hệ Một-Nhiều: Một User có nhiều Photos
    photos = relationship("Photo", back_populates="owner", cascade="all, delete-orphan")

class Photo(Base):
    __tablename__ = "photos"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    image_url = Column(String, nullable=False)
    uploaded_at = Column(DateTime, default=datetime.utcnow)
    
    # Khoá ngoại tham chiếu đến bảng users
    user_id = Column(Integer, ForeignKey("users.id"))

    # Quan hệ ngược lại: Mỗi Photo thuộc về một User
    owner = relationship("User", back_populates="photos")
