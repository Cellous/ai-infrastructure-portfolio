from fastapi import FastAPI, Request
import logging
import json
import time
from datetime import datetime

app = FastAPI()

# Structured JSON logger setup
logger = logging.getLogger("ai-runtime")
logger.setLevel(logging.INFO)

handler = logging.StreamHandler()
handler.setLevel(logging.INFO)

class JsonFormatter(logging.Formatter):
    def format(self, record):
        log_record = {
            "timestamp": datetime.utcnow().isoformat(),
            "level": record.levelname,
            "service": "ai-runtime",
            "message": record.getMessage(),
        }
        return json.dumps(log_record)

handler.setFormatter(JsonFormatter())
logger.addHandler(handler)


@app.middleware("http")
async def log_requests(request: Request, call_next):
    start_time = time.time()

    response = await call_next(request)

    duration = round((time.time() - start_time) * 1000, 2)

    logger.info(
        json.dumps({
            "event": "http_request",
            "method": request.method,
            "path": request.url.path,
            "status_code": response.status_code,
            "duration_ms": duration
        })
    )

    return response


@app.get("/health")
def health():
    logger.info("Health check requested")
    return {"status": "ok"}


@app.get("/infer")
def infer(query: str):
    logger.info(f"Inference requested: {query}")
    return {"result": f"Processed: {query}"}
