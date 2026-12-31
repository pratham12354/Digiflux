# Digiflux – RBAC-Based Company Knowledge Chatbot

Digiflux is an AI-powered company knowledge chatbot that uses Retrieval-Augmented Generation (RAG) to answer questions from company documents.

It includes role-based access control (RBAC) to ensure employees and HR users can only retrieve information they are authorized to access.

## Features

- User registration and login.
- JWT-based authentication.
- Role-based document access for HR and employees.
- AI-powered question answering using RAG.
- Document metadata extraction using an LLM.
- Semantic search using HuggingFace embeddings and ChromaDB.
- Next.js dashboard with chat interface.
- MySQL database for user and authentication data.

## Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- Redux Toolkit
- TanStack Query
- Axios
- React Hook Form
- Zod

### Backend
- Python
- FastAPI
- SQLAlchemy
- MySQL
- JWT Authentication
- pwdlib

### AI and RAG
- LangChain
- Groq API
- `openai/gpt-oss-120b`
- HuggingFace Sentence Transformers
- ChromaDB

## Project Architecture

```text
Digiflux/
├── Backend/
│   ├── src/
│   │   ├── api/
│   │   ├── auth/
│   │   ├── chatbot/
│   │   ├── config/
│   │   ├── database/
│   │   ├── ingestion/
│   │   ├── models/
│   │   ├── retrieval/
│   │   └── vectorstore/
│   ├── documents/
│   ├── requirements.txt
│   └── .env.example
│
├── Frontend/
│   ├── app/
│   ├── components/
│   ├── features/
│   ├── lib/
│   ├── providers/
│   ├── store/
│   └── .env.example
│
├── .gitignore
└── README.md
```

## How It Works

### 1. Authentication

- Users register and log in through the frontend.
- Passwords are hashed using pwdlib.
- JWT authentication is used to protect backend endpoints.
- User information and roles are stored in MySQL.

### 2. Document Ingestion

The ingestion pipeline processes company documents through these steps:

1. Load text documents.
2. Clean document content.
3. Extract structured metadata using the Groq LLM.
4. Validate document access permissions using Python.
5. Split documents into smaller chunks.
6. Generate embeddings using HuggingFace.
7. Store document chunks and metadata in ChromaDB.

### 3. Role-Based Access Control

Each document must specify its access permission.

| User Role | Accessible Documents |
|---|---|
| HR | HR-only and shared documents |
| Employee | Shared documents only |

The backend enforces these permissions during document retrieval.

### 4. Question Answering

When an authenticated user asks a question:

1. The backend identifies the user's role.
2. The retriever searches ChromaDB for relevant documents.
3. The retrieval filter restricts results according to the user's role.
4. The top 5 relevant chunks are passed to the LLM.
5. Groq generates an answer using the retrieved context.
6. The answer is returned to the frontend.

## Getting Started

### Prerequisites

Install the following:

- Python
- Node.js and npm
- MySQL Server
- Groq API key

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd Digiflux
```

### 2. Backend Setup

Open a terminal inside the `Backend` directory:

```bash
cd Backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
python -m pip install -r requirements.txt
```

### 3. Configure Backend Environment

Create your environment file from the example:

```powershell
Copy-Item .env.example .env
```

Update `Backend/.env` with your own configuration:

```dotenv
# Groq API
GROQ_API_KEY=your_groq_api_key

# MySQL Database
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=your_mysql_username
MYSQL_PASSWORD=your_mysql_password
MYSQL_DATABASE=your_database_name

# JWT Authentication
JWT_SECRET_KEY=your_secret_key
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

Create the MySQL database manually before initializing the tables.

For example:

```sql
CREATE DATABASE your_database_name;
```

### 4. Initialize MySQL Tables

From the `Backend` directory, run:

```bash
python -m src.database.init_db
```

### 5. Add Company Documents

Create or use the following directory:

```text
Backend/
└── documents/
```

Place your authorized company `.txt` documents inside this directory.

**Document access format**

Every document must contain exactly one valid access declaration.

For documents accessible to all employees:

```text
Access: All employees
```

For HR-only documents:

```text
Access: HR only
```

The access declaration must be on its own line.

**Important:**
- Only `.txt` files are currently supported.
- Documents must use UTF-8 encoding.
- Every document must contain exactly one valid access declaration.
- Do not upload confidential company documents to a public repository.
- The `Backend/documents/` directory is excluded from Git.

### 6. Run Document Ingestion

From the `Backend` directory:

```bash
python -m src.ingestion.pipeline
```

This processes the documents and stores their chunks and metadata in the local ChromaDB database.

A valid Groq API key is required because metadata extraction uses the Groq LLM.

### 7. Start the Backend

From the `Backend` directory:

```bash
uvicorn src.api.main:app --reload
```

Backend URL:

```text
http://localhost:8000
```

API documentation:

```text
http://localhost:8000/docs
```

Health check:

```text
http://localhost:8000/health
```

### 8. Frontend Setup

Open another terminal and navigate to the `Frontend` directory:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Create the frontend environment file:

```powershell
Copy-Item .env.example .env.local
```

Configure `Frontend/.env.local`:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:3000
```

## Available Frontend Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Important Configuration

The backend currently allows requests from this frontend origin:

```python
allow_origins=[
    "http://localhost:3000",
]
```

If the frontend runs on another origin, update the backend CORS configuration accordingly.

## Known Limitations

- Document ingestion currently supports `.txt` files only.
- Chat responses use normal request-response handling; token streaming is not implemented.
- ChromaDB uses local persistent storage in `Backend/chroma_db/`.
- A fresh installation requires document ingestion to populate the vector database.
- Metadata extraction requires a working Groq API key.
- The current CORS configuration is set for local frontend development.
- Company documents are not included in the repository and must be supplied separately.

## Security Notes

- Never commit real `.env` or `.env.local` files.
- Never expose API keys, passwords, or JWT secrets.
- Use your own authorized company documents.
- Keep private HR documents outside public repositories.
- Do not remove the document access validation from the backend retrieval process.

## License

Add an appropriate license before distributing this project.