import requests

url = "http://127.0.0.1:8000/analyze"

queries = [
    "burn blister",
    "snake bite",
    "bleeding wound",
    "fracture injury"
]

for q in queries:
    res = requests.get(url, params={"query": q})
    print("\nQuery:", q)
    print(res.json())