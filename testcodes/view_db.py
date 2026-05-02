import chromadb

# connect to your DB
client = chromadb.PersistentClient(path="./chroma_db")

# get collection
collection = client.get_collection("visura_medical")

# fetch all data
data = collection.get()

# print nicely
for i in range(len(data["ids"])):
    print("ID:", data["ids"][i])
    print("Condition:", data["metadatas"][i]["condition"])
    print("Steps:\n", data["metadatas"][i]["steps"])
    print("-" * 50)