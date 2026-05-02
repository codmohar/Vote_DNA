import hashlib
import json
import os
import random
import uuid
from typing import Any

import httpx
from dotenv import load_dotenv

load_dotenv()


def _ollama_base_url() -> str:
    return os.getenv("OLLAMA_BASE_URL", "http://127.0.0.1:11434").rstrip("/")


def _ollama_model() -> str:
    return os.getenv("OLLAMA_MODEL", "llama3.2").strip()


def dna_type_from_score(dna_score: float) -> str:
    if dna_score > 80:
        return "The Civic Leader"
    if dna_score > 50:
        return "The Informed Skeptic"
    return "The Observer"


def _strip_markdown_fences(text: str) -> str:
    text = text.strip()
    if text.startswith("```json"):
        text = text[7:]
    elif text.startswith("```"):
        text = text[3:]
    if text.endswith("```"):
        text = text[:-3]
    return text.strip()


def _extract_balanced_json(text: str, open_ch: str, close_ch: str) -> str | None:
    start = text.find(open_ch)
    if start < 0:
        return None
    depth = 0
    in_string = False
    escape = False
    i = start
    while i < len(text):
        c = text[i]
        if in_string:
            if escape:
                escape = False
            elif c == "\\":
                escape = True
            elif c == '"':
                in_string = False
        else:
            if c == '"':
                in_string = True
            elif c == open_ch:
                depth += 1
            elif c == close_ch:
                depth -= 1
                if depth == 0:
                    return text[start : i + 1]
        i += 1
    return None


def _parse_json_from_response(text: str) -> Any:
    """Parse model output: strict JSON, fenced code, or JSON embedded in prose."""
    t = _strip_markdown_fences(text)
    try:
        return json.loads(t)
    except json.JSONDecodeError:
        pass
    for open_ch, close_ch in (("{", "}"), ("[", "]")):
        chunk = _extract_balanced_json(t, open_ch, close_ch)
        if chunk:
            try:
                return json.loads(chunk)
            except json.JSONDecodeError:
                continue
    raise json.JSONDecodeError("Could not parse JSON from model output", text, 0)


def _ollama_chat(prompt: str, *, temperature: float = 0.75) -> str | None:
    """Call local Ollama /api/chat; return assistant message text or None."""
    base = _ollama_base_url()
    model = _ollama_model()
    if not model:
        return None
    last_err: Exception | None = None
    for use_json_format in (True, False):
        try:
            payload: dict[str, Any] = {
                "model": model,
                "messages": [{"role": "user", "content": prompt}],
                "stream": False,
                "options": {"temperature": temperature},
            }
            if use_json_format:
                payload["format"] = "json"
            with httpx.Client(timeout=180.0) as client:
                r = client.post(f"{base}/api/chat", json=payload)
            r.raise_for_status()
            body = r.json()
            content = (body.get("message") or {}).get("content")
            if isinstance(content, str) and content.strip():
                return content
        except Exception as e:
            last_err = e
            continue
    if last_err:
        print(f"Ollama LLM error: {last_err}")
    return None


def _generate_json(prompt: str, fallback: Any, *, temperature: float = 0.75) -> Any:
    raw = _ollama_chat(prompt, temperature=temperature)
    if not raw:
        print("Ollama: empty response, using fallback JSON.")
        return fallback
    try:
        return _parse_json_from_response(raw)
    except json.JSONDecodeError as e:
        print(f"JSON parse error (using fallback): {e}")
        snippet = raw[:400].replace("\n", " ")
        print(f"Model output snippet: {snippet!r}")
        return fallback


def generate_custom_scenario(dna_type: str, questionnaire_answers: list[dict] | None = None) -> dict:
    """
    Ollama-generated civic scenario tailored to Voter DNA type (and optional questionnaire answers).
    """
    qa_block = ""
    if questionnaire_answers:
        lines = [
            f"- Q: {a.get('question_title', '')} → A: {a.get('selected_option_text', '')}"
            for a in questionnaire_answers
        ]
        qa_block = (
            "The user recently answered these questionnaire items:\n"
            + "\n".join(lines)
            + "\nLet the scenario subtly reflect tensions implied by these answers.\n"
        )

    fallback = {
        "headline": f"System Error: Fallback Event ({dna_type})",
        "context": "We couldn't connect to the live scenario generation engine. Please proceed with standard protocols.",
        "choices": ["Acknowledge", "Retry", "Ignore"],
    }
    if dna_type == "The Civic Leader":
        fallback = {
            "headline": "City Council Zoning Dispute",
            "context": "A new zoning law proposes building high-density housing in your historic district. It promises affordable housing but threatens local businesses. The community looks to you.",
            "choices": ["Organize a town hall", "Draft a compromise proposal", "Oppose the measure publicly"],
        }
    elif dna_type == "The Informed Skeptic":
        fallback = {
            "headline": "Suspicious Campaign Funding",
            "context": "You notice a highly targeted ad campaign for a local candidate funded by an untraceable PAC. The claims are sensational but lack cited sources.",
            "choices": ["Investigate the PAC's origins", "Report the ads to the platform", "Ignore it as standard noise"],
        }
    else:
        fallback = {
            "headline": "New Mandatory Voting App",
            "context": "The state has just mandated a new mobile voting app, but early reports indicate potential security flaws. Your friends are asking what to do.",
            "choices": ["Advocate for paper ballots", "Wait for official security patches", "Skip voting this cycle"],
        }

    prompt = f"""
You are an expert civic tech scenario generator for an election simulator.
The user's "Voter DNA Type" is: {dna_type}.
{qa_block}
Based on this DNA type (and the questionnaire context if any), generate a realistic, modern civic scenario or dilemma they might face during an election season.
Tailor the tone and the scenario slightly to challenge or fit this specific personality.

Respond ONLY with a valid JSON object using this EXACT schema (no markdown fences):
{{
    "headline": "A short, punchy urgent title (max 10 words)",
    "context": "A 2-3 sentence description of the scenario happening in their network or community.",
    "choices": [
        "Action choice 1",
        "Action choice 2",
        "Action choice 3"
    ]
}}
"""
    data = _generate_json(prompt, fallback)
    if not isinstance(data, dict):
        return fallback
    for field in ("headline", "context", "choices"):
        if field not in data:
            return fallback
    if not isinstance(data["choices"], list) or len(data["choices"]) < 3:
        return fallback
    return data


def _fallback_questionnaire() -> list[dict]:
    return [
        {
            "title": "How do you typically consume news about elections?",
            "info": "Your news consumption habits significantly influence your Voter DNA. Understanding whether you lean on peer-to-peer discussions or algorithmic feeds helps our AI simulation predict susceptibility to misinformation and echo-chamber effects.",
            "options": [
                {"text": "Trusted News Portals", "subtext": "Mainstream media, investigative journals, or official apps", "icon": "newspaper"},
                {"text": "Personal Discussions", "subtext": "Conversations with friends, family, or community leaders", "icon": "forum"},
                {"text": "Social Media Feeds", "subtext": "X (Twitter), Facebook, TikTok, or Instagram updates", "icon": "share"},
            ],
        },
        {
            "title": "How do you engage with local elections?",
            "info": "Local elections often have a more direct impact on your daily life than national ones. Your level of engagement here strongly indicates your 'Participation' vector.",
            "options": [
                {"text": "Vote in every local election", "subtext": "School board, city council, propositions", "icon": "how_to_vote"},
                {"text": "Only major national elections", "subtext": "Presidential or midterms only", "icon": "account_balance"},
                {"text": "I don't vote", "subtext": "I feel my vote doesn't matter or I am not registered", "icon": "block"},
            ],
        },
        {
            "title": "When encountering a conflicting political opinion online, you:",
            "info": "Conflict resolution and openness to opposing views form the core of your 'Awareness' score.",
            "options": [
                {"text": "Engage to understand", "subtext": "Ask questions and try to see their perspective", "icon": "handshake"},
                {"text": "Ignore it and scroll past", "subtext": "Avoid digital confrontation", "icon": "swipe_up"},
                {"text": "Argue or block immediately", "subtext": "Protect my feed and defend my views", "icon": "gavel"},
            ],
        },
    ]


def _fallback_questionnaire_alt1() -> list[dict]:
    """Second static bank so failed Ollama runs still vary by variant_seed."""
    return [
        {
            "title": "A viral clip claims a candidate secretly changed party—no link to a primary source. You:",
            "info": "How you verify explosive claims shapes resilience to coordinated inauthentic behavior during elections.",
            "options": [
                {"text": "Check official filings and reputable fact-checkers", "subtext": "Cross-check before sharing", "icon": "fact_check"},
                {"text": "Ask friends what they think", "subtext": "Social proof before sources", "icon": "groups"},
                {"text": "Share if it feels true", "subtext": "Outrage moves faster than reading", "icon": "bolt"},
            ],
        },
        {
            "title": "Your precinct has long lines and confusing signage on election day. You:",
            "info": "Logistics stress tests whether someone stays in the process or drops out—an equity and participation signal.",
            "options": [
                {"text": "Help others find the right line and report issues", "subtext": "Stay and assist", "icon": "volunteer_activism"},
                {"text": "Wait quietly for your turn", "subtext": "Endure the delay", "icon": "schedule"},
                {"text": "Leave and try another day", "subtext": "Avoid the hassle", "icon": "exit_to_app"},
            ],
        },
        {
            "title": "A neighbor pushes a petition with cherry-picked stats. You:",
            "info": "Local persuasion is where abstract policy becomes concrete; your reflex matters for Civic DNA.",
            "options": [
                {"text": "Read the full text and opposing summaries", "subtext": "Due diligence", "icon": "menu_book"},
                {"text": "Sign if you trust them personally", "subtext": "Relationship over evidence", "icon": "handshake"},
                {"text": "Decline without engaging", "subtext": "Minimize conflict", "icon": "do_not_disturb_on"},
            ],
        },
    ]


def _fallback_questionnaire_alt2() -> list[dict]:
    """Third static bank for variety when the model is unavailable."""
    return [
        {
            "title": "A campaign texts you a personalized donation link from an unknown short code. You:",
            "info": "SMS fundraising blends convenience and phishing risk; your habit signals digital civic hygiene.",
            "options": [
                {"text": "Verify on the official campaign site first", "subtext": "Treat SMS as untrusted", "icon": "verified_user"},
                {"text": "Donate if the amount feels small", "subtext": "Low perceived risk", "icon": "payments"},
                {"text": "Delete and block", "subtext": "Avoid all unsolicited outreach", "icon": "block"},
            ],
        },
        {
            "title": "A school board candidate only posts memes about opponents. You:",
            "info": "Negative partisanship can crowd out governance detail; this probes what you reward with attention.",
            "options": [
                {"text": "Seek forums, budgets, and voting records", "subtext": "Governance-first lens", "icon": "analytics"},
                {"text": "Tune in for entertainment value", "subtext": "Politics as spectacle", "icon": "theaters"},
                {"text": "Disengage from local races", "subtext": "Focus elsewhere", "icon": "visibility_off"},
            ],
        },
        {
            "title": "You see coordinated one-line comments pushing the same URL under local news. You:",
            "info": "Astroturfing often appears as authentic chatter; your response indicates pattern recognition.",
            "options": [
                {"text": "Report suspicious repetition to the outlet", "subtext": "Flag manipulation", "icon": "flag"},
                {"text": "Ignore comments entirely", "subtext": "Read article only", "icon": "article"},
                {"text": "Click the URL out of curiosity", "subtext": "Explore the rabbit hole", "icon": "link"},
            ],
        },
    ]


def _static_question_for_step(step: int, variant_seed: str) -> dict:
    banks = (_fallback_questionnaire(), _fallback_questionnaire_alt1(), _fallback_questionnaire_alt2())
    h = int(hashlib.sha256(variant_seed.encode()).hexdigest()[:8], 16) % len(banks)
    step = max(0, min(step, 2))
    return banks[h][step]


_CIVIC_ANCHORS = [
    "a swing county where yard signs vanish overnight",
    "a college town during a compressed student voter registration drive",
    "a rural county debating a wind-farm ballot measure framed by dueling PAC ads",
    "a city facing a police oversight referendum and heated neighborhood forums",
    "a statewide vote-by-mail rollout plagued by rumor threads on group chats",
    "a primary where anonymous text blasts smear two school board candidates",
    "a district with new ID rules and confusing polling-place changes",
    "a suburb where HOA email lists become informal campaign channels",
    "a metro area transit strike overlapping with early voting week",
    "a small town council race amplified by hyper-local Facebook groups",
]


def generate_questionnaire() -> list:
    """Batch of 3 questions from Ollama, with static fallback."""
    fb = _fallback_questionnaire()
    topics = [
        "Media Literacy",
        "Local vs National Engagement",
        "Echo Chambers",
        "Misinformation Handling",
        "Debate & Conflict Resolution",
        "Campaign Finance Awareness",
        "Voter Rights & Suppression",
        "Policy Details vs Political Theater",
    ]
    selected_topics = random.sample(topics, 3)
    prompt = f"""
You are an expert civic tech researcher. Generate exactly 3 multiple-choice questions to assess a user's "Civic DNA" (their political engagement, media literacy, and decision-making style).

Focus the 3 questions on these topics respectively:
1. {selected_topics[0]}
2. {selected_topics[1]}
3. {selected_topics[2]}

For each question, provide 3 options. Order the options STRICTLY from "most actively engaged/rigorous" (option 1) to "least engaged/rigorous" (option 3).

Respond ONLY with a valid JSON array (no markdown fences):
[
    {{
        "title": "The question text",
        "info": "A 2 sentence explanation of why this question matters for their Civic DNA.",
        "options": [
            {{ "text": "Short option text", "subtext": "Brief subtext explaining the option", "icon": "material symbol name like 'newspaper' or 'forum'" }},
            {{ "text": "Short option text", "subtext": "Brief subtext explaining the option", "icon": "material symbol name" }},
            {{ "text": "Short option text", "subtext": "Brief subtext explaining the option", "icon": "material symbol name" }}
        ]
    }}
]
"""
    data = _generate_json(prompt, fb, temperature=0.82)
    if isinstance(data, list) and len(data) == 3:
        return data
    return fb


def generate_next_question(previous_answers: list[dict], variant_seed: str = "") -> dict:
    """One adaptive question from Ollama: prior answers + situational anchor + per-session seed for variety."""
    seed = (variant_seed or "").strip() or str(uuid.uuid4())
    step = len(previous_answers)
    fb_list = _fallback_questionnaire()
    if step >= 3:
        return fb_list[-1]
    fallback = _static_question_for_step(step, seed)

    rng = random.Random(int(hashlib.sha256(f"{seed}:{step}".encode()).hexdigest()[:16], 16))
    anchor = rng.choice(_CIVIC_ANCHORS)
    anchor_b = rng.choice(_CIVIC_ANCHORS)

    summary = "No prior answers yet."
    if previous_answers:
        lines = [
            f"Q: {a.get('question_title', '')} — Chosen: {a.get('selected_option_text', '')}"
            for a in previous_answers
        ]
        summary = "Prior answers:\n" + "\n".join(lines)

    follow_topics = [
        "dig deeper into media diet and verification habits",
        "probe local vs national civic participation and follow-through",
        "explore how they handle misinformation, conflict, or manipulation online",
    ]
    focus = follow_topics[step]

    prompt = f"""
You are an expert civic tech researcher building an adaptive "Civic DNA" questionnaire (US civic context, non-partisan).

Session variety id (make this run feel unique; vary wording): {seed[:12]}
Situational anchor A (place the respondent in this scene mentally): {anchor}
Situational anchor B (optional secondary texture): {anchor_b}

{summary}

Task: Generate exactly ONE multiple-choice question for step {step + 1} of 3.
- The question MUST explicitly reflect anchor A (or a concrete detail from it) in the title or stem—do not write a generic textbook question.
- It must also {focus}, and logically follow from prior answers when any exist.
- Do NOT repeat prior question titles or near-duplicate wording from the summary.
- Invent fresh plausible details; avoid copying example phrasing from this prompt.

Options: exactly 3, ordered STRICTLY from "most actively engaged/rigorous" (option 1) to "least engaged/rigorous" (option 3).
Icons: short Material Symbols names (e.g. fact_check, groups, link).

Output rules: respond with ONLY one JSON object, no markdown, no commentary:
{{
    "title": "The question text",
    "info": "Two sentences on why this matters for Civic DNA.",
    "options": [
        {{ "text": "...", "subtext": "...", "icon": "..." }},
        {{ "text": "...", "subtext": "...", "icon": "..." }},
        {{ "text": "...", "subtext": "...", "icon": "..." }}
    ]
}}
"""
    data = _generate_json(prompt, fallback, temperature=0.9)
    if not isinstance(data, dict):
        return fallback
    for field in ("title", "info", "options"):
        if field not in data:
            return fallback
    opts = data.get("options")
    if not isinstance(opts, list) or len(opts) < 3:
        return fallback
    # Normalize option dict keys if model uses slightly different keys
    normalized = []
    for o in opts[:3]:
        if not isinstance(o, dict):
            return fallback
        text = o.get("text") or o.get("label") or o.get("title")
        sub = o.get("subtext") or o.get("description") or o.get("detail") or ""
        icon = o.get("icon") or "help"
        if not isinstance(text, str) or not text.strip():
            return fallback
        normalized.append(
            {"text": text.strip(), "subtext": str(sub).strip() or " ", "icon": str(icon).strip() or "help"}
        )
    out = {**data, "options": normalized}
    return out


def predict_situation(dna_score: float, answers: list[dict]) -> dict:
    """Ollama: likely civic situations, risks, and strengths."""
    dna_type = dna_type_from_score(dna_score)
    qa_lines = [
        f"- {a.get('question_title', '')}: {a.get('selected_option_text', '')}"
        for a in answers
    ]
    qa_block = "\n".join(qa_lines) if qa_lines else "(no questionnaire detail)"

    fallback = {
        "situation_summary": (
            f"As {dna_type}, you may face scenarios where sound bites spread faster than sourced facts. "
            "Stress-testing your habits before high-stakes elections reduces surprise outcomes."
        ),
        "risk_level": "moderate" if 40 <= dna_score <= 75 else "low" if dna_score > 75 else "high",
        "stressors": [
            "Algorithmic feeds prioritizing outrage over accuracy",
            "Last-minute voting rule changes or polling place confusion",
        ],
        "strengths": [
            "You completed the civic self-assessment — a strong baseline for awareness",
        ],
    }

    prompt = f"""
You analyze civic behavior profiles for an educational election-literacy app (not medical or legal advice).

Voter DNA type (from score rules): {dna_type}
Numeric score (0-105 approximate): {dna_score}

Questionnaire responses:
{qa_block}

Return a concise JSON object (no markdown fences):
{{
    "situation_summary": "3-4 sentences predicting realistic civic/election situations this user may encounter and how they might unfold given their answers.",
    "risk_level": "low" | "moderate" | "high",
    "stressors": ["2-4 short bullet strings: situational stressors or failure modes"],
    "strengths": ["2-4 short bullet strings: protective habits or strengths"]
}}

risk_level should reflect susceptibility to misinformation, disengagement, or volatile discourse — not personal moral judgment.
"""
    data = _generate_json(prompt, fallback)
    if not isinstance(data, dict):
        return fallback
    for k in ("situation_summary", "risk_level", "stressors", "strengths"):
        if k not in data:
            return fallback
    rl = str(data["risk_level"]).lower()
    if rl not in ("low", "moderate", "high"):
        data["risk_level"] = fallback["risk_level"]
    return data
