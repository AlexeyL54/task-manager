from pydantic import BaseModel
from datetime import datetime, date


class TaskGet(BaseModel):
    id: int
    name: str
    description: str | None = None
    category_id: int
    status: str
    created_at: datetime
    deadline: date | None = None


class ReplyGet(BaseModel):
    status_name: str
    amount: int
