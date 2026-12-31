
from functools import lru_cache

from src.config.settings import GROQ_API_KEY, GROQ_MODEL
from langchain_groq import ChatGroq

from src.chatbot.prompt import prompt
from src.retrieval.retriever import retrieve_documents


@lru_cache(maxsize=1)
def get_llm():
    return ChatGroq(
        model=GROQ_MODEL,
        temperature=0,
        api_key=GROQ_API_KEY
    )


def ask_question(question: str, user_role: str):
    documents = retrieve_documents(question, user_role)
    context = "\n\n".join(doc.page_content for doc in documents)

    chain = prompt | get_llm()

    response = chain.invoke({
        "context": context,
        "question": question
    })

    return response.content


def stream_question(question: str, user_role: str):
    documents = retrieve_documents(question, user_role)
    context = "\n\n".join(doc.page_content for doc in documents)

    chain = prompt | get_llm()

    for chunk in chain.stream({
        "context": context,
        "question": question
    }):
        if chunk.content:
            yield chunk.content
