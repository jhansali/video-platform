from fastapi import FastAPI

app = FastAPI(title="Video Platform API")

@app.get("/health")
def health():
    return {"ok": True}