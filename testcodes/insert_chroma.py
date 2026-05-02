import json
import chromadb
from chromadb.config import Settings

# Load dataset
with open("visura_protocols.json", "r") as f:
    data = json.load(f)

# Init DB
client = chromadb.PersistentClient(
    path="./chroma_db",
    settings=Settings(anonymized_telemetry=False)
)

collection = client.get_or_create_collection("visura_medical")

ids = []
docs = []
metas = []

for item in data:
    ids.append(item["id"])
    docs.append(item["condition"] + " " + item["tags"])
    metas.append(item)

collection.add(
    ids=ids,
    documents=docs,
    metadatas=metas
)

print(f"✅ Inserted {len(ids)} conditions into ChromaDB")