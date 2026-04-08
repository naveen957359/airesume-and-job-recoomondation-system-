import sys
import json
import numpy as np
import warnings
import os

# Suppress all warnings to ensure stdout ONLY contains the JSON results
warnings.filterwarnings("ignore")
os.environ['PYTHONWARNINGS'] = 'ignore'

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def calculate_similarity(resume_text, jobs):
    """
    Calculates TF-IDF Cosine Similarity between resume and multiple job listings.
    """
    if not jobs:
        return []

    # Prepare document list (Resume is 1st document)
    # Combine title and source-related description info if available
    job_docs = [f"{j.get('title', '')} {j.get('company', '')} {j.get('source', '')}" for j in jobs]
    documents = [resume_text] + job_docs

    try:
        # Create TF-IDF Vectorizer
        vectorizer = TfidfVectorizer(
            stop_words='english', 
            ngram_range=(1, 2), # Unigrams and bigrams (e.g., "Software Engineer")
            lowercase=True
        )
        
        # Build TF-IDF Matrix
        tfidf_matrix = vectorizer.fit_transform(documents)
        
        # Calculate Cosine Similarity between resume (idx 0) and all jobs (idx 1 to N)
        similarity_scores = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:]).flatten()
        
        results = []
        for i, score in enumerate(similarity_scores):
            # Map score to 0-100 range and round it
            # We add a base match factor so scores aren't too low for relevant titles
            base_score = 40 if any(word in job_docs[i].lower() for word in resume_text.lower().split()) else 0
            final_score = int(min(100, (score * 100) + (base_score * (1 - score))))
            
            results.append({
                "index": i,
                "aiScore": final_score,
                "matchLevel": "High" if final_score >= 80 else "Medium" if final_score >= 50 else "Low"
            })
            
        return results
    except Exception as e:
        # Fallback if TF-IDF fails
        return [{"index": i, "aiScore": 0} for i in range(len(jobs))]

if __name__ == "__main__":
    try:
        # Read from stdin (Node will pipe data here)
        input_data = json.load(sys.stdin)
        resume_text = input_data.get('resumeText', '')
        jobs = input_data.get('jobs', [])
        
        results = calculate_similarity(resume_text, jobs)
        print(json.dumps(results))
    except Exception as e:
        print(json.dumps([]))
