from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine, Base
from routers import documents

# Create all DB tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Markdown Live Workspace API",
    description="REST API for managing Markdown documents",
    version="1.0.0",
)

# Allow all origins for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(documents.router)


@app.get("/")
def root():
    return {"message": "Markdown Live Workspace API is running"}
