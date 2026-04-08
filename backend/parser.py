import sys
import json
import re
import io
from pdfminer.high_level import extract_text

# Extended skill list for accurate extraction
SKILLS_DB = [
    "python", "java", "react", "node", "nodejs", "mongodb", "machine learning",
    "javascript", "typescript", "express", "sql", "postgres", "aws", "docker",
    "kubernetes", "pytorch", "tensorflow", "django", "flask", "html", "css",
    "tailwind", "git", "rest api", "graphql", "redux", "cloud", "devops",
    "c++", "c#", "php", "ruby", "rust", "go", "swift", "kotlin", "scala",
    "angular", "vue", "nextjs", "next.js", "bootstrap", "firebase", "azure", 
    "gcp", "linux", "spark", "hadoop", "spark", "tableau", "bi", "data science"
]

def extract_skills(pdf_path):
    try:
        # Extract text from PDF
        text = extract_text(pdf_path).lower()
        
        # Enhanced extraction logic using regex for word boundaries
        found_skills = []
        for skill in SKILLS_DB:
            # Check for skill with word boundaries (\b for word edges)
            pattern = rf'\b{re.escape(skill)}\b'
            if re.search(pattern, text):
                # Format the skill nicely (Title Case or All Caps for short ones)
                if len(skill) <= 3 or skill in ["nodejs", "nextjs", "graphql"]:
                    found_skills.append(skill.upper())
                else:
                    found_skills.append(skill.title())
        
        return sorted(list(set(found_skills)))
    except Exception as e:
        # Return empty list if PDF mining fails
        return []

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps([]))
        sys.exit(1)
    
    file_path = sys.argv[1]
    skills = extract_skills(file_path)
    print(json.dumps(skills))
