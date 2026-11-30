from datetime import date
from pydantic import BaseModel, Field


class TaskCreate(BaseModel):
    name: str = Field(min_length=1, max_length=64)
    description: str | None = None
    category_id: int = Field(gt=0)
    deadline: date | None = None


class TaskUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=64)
    description: str | None = None
    category_id: int | None = Field(default=None, gt=0)
    status: str | None = Field(default=None, min_length=1, max_length=32)
    deadline: date | None = None


class CategoryCreate(BaseModel):
    name: str = Field(min_length=1, max_length=64)
    description: str | None = None


class CategoryUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=64)
    description: str | None = None


class CategoryGet(BaseModel):
    id: int
    name: str
    description: str | None = None


class StatusGet(BaseModel):
    name: str
