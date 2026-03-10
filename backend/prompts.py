def resume_prompt(data):
    print("Generating resume prompt with data:", data)
    return f"""
You are a professional HR resume writer.

Write a COMPLETE professional resume using the information below.
Candidate Information:
Name: {data['name']}
Email: {data['email']}
Phone: {data['phone']}
Target Role: {data['job_role']}

Skills:
{data['skills']}

Experience:
{data['experience']}

Education:
{data['education']}

Projects:
{data['projects']}

Return the resume in the following format:

NAME
Email | Phone

PROFESSIONAL SUMMARY
(2-3 lines summary)

SKILLS
- skill 1
- skill 2

WORK EXPERIENCE
- experience description

PROJECTS
- project description

EDUCATION
- education details

Write a full resume, not a short summary.
"""


def cover_prompt(data):

    return f"""
Write a professional cover letter.

Applicant Name: {data['name']}
Applying For: {data['job_role']}

Skills:
{data['skills']}

Experience:
{data['experience']}

Projects:
{data['projects']}

Write a short professional cover letter suitable for job application.
"""