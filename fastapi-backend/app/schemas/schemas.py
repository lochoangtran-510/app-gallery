from typing import List, Optional
from datetime import datetime
from pydantic import BaseModel, EmailStr

# --- USER SCHEMAS ---
class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

# --- PHOTO SCHEMAS ---
class PhotoBase(BaseModel):
    title: str
    description: Optional[str] = None

class PhotoCreate(PhotoBase):
    pass

class PhotoUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None

class Photo(PhotoBase):
    id: int
    image_url: str
    uploaded_at: datetime
    user_id: int
    class Config:
        from_attributes = True
