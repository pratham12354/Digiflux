import uuid

from src.ingestion.loader import load_documents
from src.ingestion.cleaning import clean_text
from src.ingestion.chunking import split_documents
from src.ingestion.metadata_extractor import extract_metadata
from src.vectorstore.chroma import store_documents


def process_documents():

    # 1. Load original documents
    documents = load_documents()

    processed_documents = []

    for doc in documents:

        # 2. Clean document text
        doc.page_content = clean_text(doc.page_content)

        # 3. Extract metadata using LLM
        metadata = extract_metadata(doc.page_content)

        # 4. Generate a stable document ID
        source = doc.metadata.get("source", "")

        if not source:
            raise ValueError("Document source is missing.")

        document_id = str(
            uuid.uuid5(uuid.NAMESPACE_URL, source)
        )

        metadata["document_id"] = document_id

        # 5. Attach metadata to original document
        doc.metadata = metadata

        processed_documents.append(doc)

    # 6. Split documents into chunks
    chunks = split_documents(processed_documents)

    for index, chunk in enumerate(chunks):
        chunk.metadata["chunk_index"] = index

    print("Total documents:", len(documents))
    print("Total chunks:", len(chunks))

    # 7. Store chunks and metadata in ChromaDB
    vector_store = store_documents(chunks)

    print("Documents and metadata stored successfully!")

    return chunks


if __name__ == "__main__":
    process_documents()
