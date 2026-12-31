from langchain_chroma import Chroma
from src.ingestion.embedding import get_embedding_model


def get_vector_store():

    embedding_model = get_embedding_model()

    vector_store = Chroma(
        collection_name="company_documents",
        embedding_function=embedding_model,
        persist_directory="./chroma_db"
    )

    return vector_store


def store_documents(chunks):

    vector_store = get_vector_store()

    chunk_ids = []

    for chunk in chunks:

        document_id = chunk.metadata["document_id"]
        chunk_index = chunk.metadata.get("chunk_index")

        if chunk_index is None:
            raise ValueError("Chunk index is missing.")

        chunk_id = f"{document_id}_{chunk_index}"

        chunk_ids.append(chunk_id)

    vector_store.add_documents(
        documents=chunks,
        ids=chunk_ids
    )

    print("Documents successfully stored in ChromaDB!")

    return vector_store
