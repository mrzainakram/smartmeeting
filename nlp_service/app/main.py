from datetime import datetime
from typing import List

from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Smart Meeting NLP Service")


class NotePayload(BaseModel):
    meeting_id: str
    notes: str


class Task(BaseModel):
    title: str
    owner: str | None = None
    due_date: datetime | None = None


class ExtractionResponse(BaseModel):
    meeting_id: str
    tasks: List[Task]


def dummy_extractor(notes: str) -> List[Task]:
    keywords = [line.strip() for line in notes.split('\n') if line.strip() and line.endswith(':')]
    return [Task(title=kw.rstrip(':'), owner=None, due_date=None) for kw in keywords]


@app.post('/tasks/extract', response_model=ExtractionResponse)
async def extract_tasks(payload: NotePayload) -> ExtractionResponse:
    tasks = dummy_extractor(payload.notes)
    return ExtractionResponse(meeting_id=payload.meeting_id, tasks=tasks)


@app.get('/health')
async def health():
    return {'status': 'ok', 'service': 'nlp', 'timestamp': datetime.utcnow().isoformat()}
