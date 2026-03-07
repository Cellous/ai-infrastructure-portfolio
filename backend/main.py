from fastapi import FastAPI, Request
import logging
import json
import time
import uuid
from datetime import datetime

app = FastAPI()

# -----------------------------
# Structured Logger
# -----------------------------

class JsonFormatter(logging.Formatter):
    def format(self, record):
        log_record = {
            "timestamp": datetime.utcnow().isoformat(),
            "level": record.levelname,
            "service": "ai-runtime",
        }

        if hasattr(record, "extra_fields"):
            log_record.update(record.extra_fields)

        return json.dumps(log_record)


logger = logging.getLogger("ai-runtime")
logger.setLevel(logging.INFO)

handler = logging.StreamHandler()
handler.setFormatter(JsonFormatter())
logger.addHandler(handler)


def log_event(level: str, **kwargs):
    extra = {"extra_fields": kwargs}
    if level == "info":
        logger.info("", extra=extra)
    elif level == "error":
        logger.error("", extra=extra)


# -----------------------------
# Middleware with Request ID
# -----------------------------

@app.middleware("http")
async def log_requests(request: Request, call_next):
    request_id = str(uuid.uuid4())
    start_time = time.time()

    response = await call_next(request)

    duration = round((time.time() - start_time) * 1000, 2)

    log_event(
        "info",
        event="http_request",
        request_id=request_id,
        method=request.method,
        path=request.url.path,
        status_code=response.status_code,
        duration_ms=duration
    )

    response.headers["X-Request-ID"] = request_id
    return response


# -----------------------------
# Endpoints
# -----------------------------

@app.get("/health")
def health():
    log_event(
        "info",
        event="health_check"
    )
    return {"status": "ok"}


@app.get("/infer")
def infer(query: str):
    log_event(
        "info",
        event="inference_request",
        query=query
    )
    return {"result": f"Processed: {query}"}
