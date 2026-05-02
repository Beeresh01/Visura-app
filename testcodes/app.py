from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import chromadb
from chromadb.utils import embedding_functions

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# load embedding
embedding_function = embedding_functions.SentenceTransformerEmbeddingFunction(
    model_name="all-MiniLM-L6-v2"
)

# connect DB
BASE_DIR = Path(__file__).resolve().parent
client = chromadb.PersistentClient(path=str(BASE_DIR / "chroma_db"))

collection = client.get_or_create_collection("visura_medical")

@app.get("/")
def home():
    return {"message": "VISURA RAG API Running"}

@app.get("/analyze")
def analyze(query: str):
    result = collection.query(
        query_texts=[query],
        n_results=1
    )

    data = result["metadatas"][0][0]
    distance = result["distances"][0][0]

    # confidence logic
    if distance < 0.3:
        confidence = "High"
    elif distance < 0.6:
        confidence = "Medium"
    else:
        confidence = "Low"

    return {
        "condition": data["condition"],
        "steps": data["steps"],
        "confidence": confidence
    }