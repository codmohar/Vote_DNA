from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func
from .database import Base

class VoterProfile(Base):
    __tablename__ = "voter_profiles"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String, unique=True, index=True)
    dna_type = Column(String, nullable=True)  # e.g., "The Skeptic", "The Idealist"
    dna_score = Column(Float, default=0.0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
