
import os

from dotenv import load_dotenv
from langchain_groq import ChatGroq

from src.chatbot.prompt import prompt
from src.retrieval.retriever import retrieve_documents

load_dotenv()


def get_llm():

    llm = ChatGroq(
        model="openai/gpt-oss-120b",
        temperature=0,
        api_key=os.getenv("GROQ_API_KEY")
    )

    return llm


def ask_question(question: str, user_role: str):

    # Step 1: Retrieve relevant documents
    documents = retrieve_documents(question, user_role)

    # Step 2: Combine retrieved content
    context = "\n\n".join(
        doc.page_content for doc in documents
    )

    # Step 3: Create LLM
    llm = get_llm()

    # Step 4: Create prompt and generate answer
    chain = prompt | llm

    response = chain.invoke({
        "context": context,
        "question": question
    })

    return response.content
