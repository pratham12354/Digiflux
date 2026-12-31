
from sqlalchemy import Column, Integer, String, DateTime, Enum
from sqlalchemy.sql import func

from src.database.mysql import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)

    name = Column(String(100), nullable=False)

    email = Column(String(255), unique=True, index=True, nullable=False)

    password_hash = Column(String(255), nullable=False)

    role = Column(
        Enum("hr", "employee", name="user_role"),
        nullable=False,
        default="employee"
    )

    created_at = Column(
        DateTime,
        server_default=func.now(),
        nullable=False
    )
