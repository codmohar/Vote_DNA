from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class DNAProfileCreate(BaseModel):
    session_id: str
    dna_score: float

class DNAProfileResponse(BaseModel):
    id: int
    session_id: str
    dna_type: Optional[str]
    dna_score: float
    created_at: datetime

    class Config:
        from_attributes = True

class AnswerItem(BaseModel):
    question_title: str
    selected_option_text: str
    selected_index: int

class ScenarioRequest(BaseModel):
    dna_type: str
    answers: list[AnswerItem] = []

class ScenarioResponse(BaseModel):
    headline: str
    context: str
    choices: list[str]

class QuestionOption(BaseModel):
    text: str
    subtext: str
    icon: str

class Question(BaseModel):
    title: str
    info: str
    options: list[QuestionOption]

class QuestionnaireResponse(BaseModel):
    questions: list[Question]

class NextQuestionRequest(BaseModel):
    answers: list[AnswerItem] = []
    # Sent once per questionnaire visit so Ollama can vary wording and situational framing.
    variant_seed: str = ""

class NextQuestionResponse(BaseModel):
    question: Question
    step_index: int
    total_steps: int = 3

class SituationPredictionRequest(BaseModel):
    dna_score: float
    answers: list[AnswerItem]

class SituationPredictionResponse(BaseModel):
    situation_summary: str
    risk_level: str
    stressors: list[str]
    strengths: list[str]
