from sqlalchemy.orm import Session
from sqlalchemy import func
from models import Document
from schemas import DocumentCreate, DocumentUpdate
from typing import List, Optional


def get_documents(db: Session, skip: int = 0, limit: int = 100) -> List[Document]:
    return db.query(Document).order_by(Document.updated_at.desc()).offset(skip).limit(limit).all()


def get_document(db: Session, document_id: int) -> Optional[Document]:
    return db.query(Document).filter(Document.id == document_id).first()


def create_document(db: Session, document: DocumentCreate) -> Document:
    db_doc = Document(title=document.title, content=document.content)
    db.add(db_doc)
    db.commit()
    db.refresh(db_doc)
    return db_doc


def update_document(db: Session, document_id: int, document: DocumentUpdate) -> Optional[Document]:
    db_doc = db.query(Document).filter(Document.id == document_id).first()
    if not db_doc:
        return None
    update_data = document.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_doc, field, value)
    # Manually update the updated_at timestamp
    db_doc.updated_at = func.now()
    db.commit()
    db.refresh(db_doc)
    return db_doc


def delete_document(db: Session, document_id: int) -> bool:
    db_doc = db.query(Document).filter(Document.id == document_id).first()
    if not db_doc:
        return False
    db.delete(db_doc)
    db.commit()
    return True
