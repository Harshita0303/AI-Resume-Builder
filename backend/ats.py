from sklearn.feature_extraction.text import CountVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def calculate_ats(data):

    resume_text = f"""
    {data['skills']} {data['experience']} {data['projects']}
    """

    job_description = data["job_role"]

    vectorizer = CountVectorizer().fit_transform(
        [resume_text, job_description]
    )

    similarity = cosine_similarity(vectorizer)

    score = round(similarity[0][1] * 100)

    return score