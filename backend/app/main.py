from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from . import models, schemas, database
from .database import engine, ensure_sqlite_schema
from .llm import (
    generate_custom_scenario,
    generate_next_question,
    generate_questionnaire,
    predict_situation,
)

models.Base.metadata.create_all(bind=engine)
ensure_sqlite_schema()

app = FastAPI(title="VoteSmart DNA API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

@app.get("/")
def read_root():
    return {"message": "Welcome to VoteSmart DNA API"}

@app.post("/dna_profile/", response_model=schemas.DNAProfileResponse)
def create_profile(profile: schemas.DNAProfileCreate, db: Session = Depends(database.get_db)):
    # Simple logic for MVP DNA classification
    dna_type = "The Observer"
    if profile.dna_score > 80:
        dna_type = "The Civic Leader"
    elif profile.dna_score > 50:
        dna_type = "The Informed Skeptic"
    
    db_profile = models.VoterProfile(
        session_id=profile.session_id,
        dna_type=dna_type,
        dna_score=profile.dna_score
    )
    db.add(db_profile)
    db.commit()
    db.refresh(db_profile)
    return db_profile

@app.get("/dna_profile/{session_id}", response_model=schemas.DNAProfileResponse)
def get_profile(session_id: str, db: Session = Depends(database.get_db)):
    profile = db.query(models.VoterProfile).filter(models.VoterProfile.session_id == session_id).first()
    if profile is None:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile

@app.post("/generate_scenario/", response_model=schemas.ScenarioResponse)
def generate_scenario(request: schemas.ScenarioRequest):
    ans = [a.model_dump() for a in request.answers]
    scenario_data = generate_custom_scenario(request.dna_type, questionnaire_answers=ans or None)
    return schemas.ScenarioResponse(**scenario_data)

@app.get("/generate_questions/", response_model=schemas.QuestionnaireResponse)
def generate_questions():
    questions_data = generate_questionnaire()
    return schemas.QuestionnaireResponse(questions=questions_data)

@app.post("/questionnaire/next_question/", response_model=schemas.NextQuestionResponse)
def questionnaire_next_question(body: schemas.NextQuestionRequest):
    if len(body.answers) >= 3:
        raise HTTPException(status_code=400, detail="Questionnaire already complete")
    prev = [a.model_dump() for a in body.answers]
    q = generate_next_question(prev, variant_seed=body.variant_seed)
    return schemas.NextQuestionResponse(
        question=q,
        step_index=len(body.answers),
        total_steps=3,
    )

@app.post("/predict_situation/", response_model=schemas.SituationPredictionResponse)
def situation_prediction(body: schemas.SituationPredictionRequest):
    data = predict_situation(body.dna_score, [a.model_dump() for a in body.answers])
    return schemas.SituationPredictionResponse(**data)
