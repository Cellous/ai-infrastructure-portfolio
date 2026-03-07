from fastapi import FastAPI
from pydantic import BaseModel
import logging
from datetime import datetime

# Structured logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("ai-runtime")

app = FastAPI(title="AI Runtime Service")

class InferenceRequest(BaseModel):
    input: str

@app.get("/health")
def health():
    logger.info("Health check requested")
    return {"status": "ok", "service": "ai-runtime"}

@app.post("/infer")
def infer(request: InferenceRequest):
    logger.info(f"Inference request received: {request.input}")
    
    # Deterministic placeholder logic
    result = request.input.upper()

    return {
        "input": request.input,
        "output": result,
        "timestamp": datetime.utcnow().isoformat()
    }
