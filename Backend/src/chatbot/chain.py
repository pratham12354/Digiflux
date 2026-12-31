
from functools import lru_cache

from langchain_groq import ChatGroq

from src.config.settings import GROQ_API_KEY, GROQ_MODEL
from src.chatbot.prompt import prompt
from src.retrieval.retriever import retrieve_documents


@lru_cache(maxsize=1)
def get_llm():
    return ChatGroq(
        model=GROQ_MODEL,
        temperature=0,
        api_key=GROQ_API_KEY,
    )


@lru_cache(maxsize=1)
def get_chain():
    return prompt | get_llm()


def get_context(question: str, user_role: str):
    documents = retrieve_documents(question, user_role)

    context = "\n\n".join(
        doc.page_content for doc in documents
    )

    return context, documents


def ask_question(question: str, user_role: str):

    context, documents = get_context(question, user_role)

    if not documents:
        return "I couldn't find relevant information in the available documents."

    response = get_chain().invoke({
        "context": context,
        "question": question,
    })

    return response.content


def stream_question(question: str, user_role: str):

    context, documents = get_context(question, user_role)

    if not documents:
        yield "I couldn't find relevant information in the available documents."
        return

    for chunk in get_chain().stream({
        "context": context,
        "question": question,
    }):
        if chunk.content:
            yield chunk.content
