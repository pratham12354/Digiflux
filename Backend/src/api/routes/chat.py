
from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

from src.auth.dependencies import get_current_user
from src.models.user import User
from src.chatbot.chain import stream_question



router = APIRouter(prefix="/chat", tags=["Chat"])


class ChatRequest(BaseModel):
    question: str


@router.post("/ask")
def chat(
    request: ChatRequest,
    current_user: User = Depends(get_current_user)
):

    return StreamingResponse(
        stream_question(
            question=request.question,
            user_role=current_user.role
        ),
        media_type="text/plain",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no"
        }
    )
