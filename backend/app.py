from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel

from model import generate_text
from prompts import resume_prompt, cover_prompt
from ats import calculate_ats
from pdf_generator import create_pdf

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class UserInput(BaseModel):

    name:str
    email:str
    phone:str
    skills:str
    experience:str
    education:str
    projects:str
    job_role:str


@app.post("/generate_resume")
def generate_resume(data:UserInput):
    print("Received data:", data)
    resume = generate_text(resume_prompt(data.dict()))

    return {"resume":resume}


@app.post("/generate_cover")
def generate_cover(data:UserInput):

    cover = generate_text(cover_prompt(data.dict()))

    return {"cover_letter":cover}


@app.post("/ats_score")
def ats_score(data:UserInput):

    score = calculate_ats(data.dict())

    return {"ats_score":score}


@app.post("/download_resume")
def download_resume(data:UserInput):

    resume = generate_text(resume_prompt(data.dict()))

    filename="resume.pdf"

    create_pdf(filename, resume)

    return FileResponse(
        filename,
        media_type="application/pdf",
        filename="AI_Resume.pdf"
    )


@app.post("/download_cover")
def download_cover(data:UserInput):

    cover = generate_text(cover_prompt(data.dict()))

    filename="cover_letter.pdf"

    create_pdf(filename, cover)

    return FileResponse(
        filename,
        media_type="application/pdf",
        filename="AI_CoverLetter.pdf"
    )