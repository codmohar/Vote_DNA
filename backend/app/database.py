from sqlalchemy import create_engine, text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

SQLALCHEMY_DATABASE_URL = "sqlite:///./votesmart.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def ensure_sqlite_schema() -> None:
    """Add columns missing from older DB files (create_all does not alter tables)."""
    if engine.dialect.name != "sqlite":
        return
    with engine.begin() as conn:
        r = conn.execute(
            text(
                "SELECT 1 FROM sqlite_master WHERE type='table' AND name='voter_profiles'"
            )
        )
        if not r.fetchone():
            return
        rows = conn.execute(text("PRAGMA table_info(voter_profiles)")).fetchall()
        names = {row[1] for row in rows}
        if "dna_score" not in names:
            conn.execute(
                text("ALTER TABLE voter_profiles ADD COLUMN dna_score FLOAT DEFAULT 0.0")
            )

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
