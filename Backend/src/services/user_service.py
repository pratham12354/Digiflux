from sqlalchemy.orm import Session

from src.models.user import User
from src.schemas.user import UserCreate
from src.auth.security import hash_password
from src.auth.jwt import create_access_token
from src.auth.security import hash_password, verify_password


def register_user(user_data: UserCreate, db: Session):

    # Check whether email already exists
    existing_user = db.query(User).filter(
        User.email == user_data.email
    ).first()

    if existing_user:
        raise ValueError(
        "This email is already registered. Please log in."
        )

    # Hash the password
    hashed_password = hash_password(user_data.password)

    # Create new user
    new_user = User(
        name=user_data.name,
        email=str(user_data.email),
        password_hash=hashed_password,
        role=user_data.role
    )

    # Save user in MySQL
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user






def login_user(email: str, password: str, db: Session):
    user = db.query(User).filter(
        User.email == email
    ).first()

    if not user:
        return None

    if not verify_password(password, user.password_hash):
        return None

    access_token = create_access_token(
        data={
            "sub": str(user.id),
            "role": user.role
        }
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }
