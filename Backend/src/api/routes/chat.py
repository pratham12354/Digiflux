
from fastapi import APIRouter, Depends
from pydantic import BaseModel

from src.auth.dependencies import get_current_user
from src.models.user import User
from src.chatbot.chain import ask_question


router = APIRouter(prefix="/chat", tags=["Chat"])


class ChatRequest(BaseModel):
    question: str


class ChatResponse(BaseModel):
    answer: str


@router.post("/ask", response_model=ChatResponse)
def chat(
    request: ChatRequest,
    current_user: User = Depends(get_current_user)
):
    print("User:", current_user.name)
    print("Role:", current_user.role)
    answer = ask_question(
        question=request.question,
        user_role=current_user.role
    )

    return {"answer": answer}
