
from src.vectorstore.chroma import get_vector_store


def retrieve_documents(question: str, user_role: str):

    vector_store = get_vector_store()

    # HR can access both document types
    if user_role == "hr":
        allowed_roles = ["hr_only", "all_employees"]

    # Employees can access only shared documents
    elif user_role == "employee":
        allowed_roles = ["all_employees"]

    else:
        raise ValueError("Invalid user role.")

    search_query = f"{question} Leave Policy team lead department head leave approval"

    results = vector_store.similarity_search(
        query=search_query,
        k=3,
        filter={
            "allowed_roles": {
                "$in": allowed_roles
            }
        }
    )

    return results
