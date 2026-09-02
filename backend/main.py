from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional


app = FastAPI(
    title="SchemeSaathi API",
    version="0.1.0"
)


# =========================================================
# CORS
# =========================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://schemesaathi1.onrender.com",
        "http://localhost:5173",
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================================================
# REQUEST MODEL
# =========================================================

class UserDetails(BaseModel):
    age: int
    state: str
    income: float
    occupation: str

    educationLevel: Optional[str] = ""
    percentage: Optional[float] = None
    category: Optional[str] = ""

    courseType: Optional[str] = ""

    ownsLand: Optional[str] = ""
    landSize: Optional[float] = None
    farmingType: Optional[str] = ""
    hasKCC: Optional[str] = ""
    irrigation: Optional[str] = ""

    student: bool = False

    area: Optional[str] = ""
    gender: Optional[str] = ""


# =========================================================
# HEALTH CHECK
# =========================================================

@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "message": "SchemeSaathi backend is running"
    }


# =========================================================
# SCHEME DATABASE
# =========================================================

SCHEMES = [

    # -----------------------------------------------------
    # STUDENT SCHEMES
    # -----------------------------------------------------

    {
        "name": "Post Matric Scholarship Scheme",
        "description": "Financial assistance for eligible students pursuing education after matriculation.",
        "category": "Education",
        "occupation": "Student",
        "min_age": 15,
        "max_age": 40,
        "max_income": 500000,
        "categories": ["SC", "ST", "OBC"],
        "course_types": [
            "Engineering",
            "Medical",
            "Arts",
            "Commerce",
            "Science",
            "Management",
            "Other"
        ],
        "url": "https://scholarships.gov.in/"
    },

    {
        "name": "Central Sector Scheme of Scholarship",
        "description": "Scholarship support for meritorious students pursuing higher education.",
        "category": "Education",
        "occupation": "Student",
        "min_age": 17,
        "max_age": 30,
        "max_income": 800000,
        "categories": ["General", "OBC", "SC", "ST", "EWS"],
        "course_types": [
            "Engineering",
            "Medical",
            "Arts",
            "Commerce",
            "Science",
            "Management",
            "Other"
        ],
        "url": "https://scholarships.gov.in/"
    },

    {
        "name": "National Means-cum-Merit Scholarship Scheme",
        "description": "Financial support for eligible students to continue secondary education.",
        "category": "Education",
        "occupation": "Student",
        "min_age": 10,
        "max_age": 25,
        "max_income": 350000,
        "categories": ["General", "OBC", "SC", "ST", "EWS"],
        "course_types": [
            "Other"
        ],
        "url": "https://scholarships.gov.in/"
    },


    # -----------------------------------------------------
    # FARMER SCHEMES
    # -----------------------------------------------------

    {
        "name": "PM-KISAN",
        "description": "Income support scheme for eligible landholding farmer families.",
        "category": "Agriculture",
        "occupation": "Farmer",
        "min_age": 18,
        "max_age": 100,
        "max_income": 1000000,
        "requires_land": True,
        "url": "https://pmkisan.gov.in/"
    },

    {
        "name": "Kisan Credit Card Scheme",
        "description": "Credit support for farmers to meet agricultural and related financial requirements.",
        "category": "Agriculture",
        "occupation": "Farmer",
        "min_age": 18,
        "max_age": 75,
        "max_income": 1000000,
        "url": "https://www.myscheme.gov.in/"
    },

    {
        "name": "Pradhan Mantri Fasal Bima Yojana",
        "description": "Crop insurance support for farmers against specified crop losses.",
        "category": "Agriculture",
        "occupation": "Farmer",
        "min_age": 18,
        "max_age": 100,
        "max_income": 1500000,
        "url": "https://pmfby.gov.in/"
    },


    # -----------------------------------------------------
    # JOB SEEKER SCHEMES
    # -----------------------------------------------------

    {
        "name": "Pradhan Mantri Kaushal Vikas Yojana",
        "description": "Skill development and training opportunities for eligible candidates.",
        "category": "Skill Development",
        "occupation": "Job Seeker",
        "min_age": 15,
        "max_age": 45,
        "max_income": 800000,
        "url": "https://www.pmkvyofficial.org/"
    },

    {
        "name": "National Career Service",
        "description": "Employment and career-related services for job seekers.",
        "category": "Employment",
        "occupation": "Job Seeker",
        "min_age": 18,
        "max_age": 60,
        "max_income": 1500000,
        "url": "https://www.ncs.gov.in/"
    },


    # -----------------------------------------------------
    # WOMEN
    # -----------------------------------------------------

    {
        "name": "Beti Bachao Beti Padhao",
        "description": "Government initiative supporting the education and empowerment of girls.",
        "category": "Women & Child",
        "occupation": "Woman",
        "min_age": 0,
        "max_age": 100,
        "max_income": 1000000,
        "gender": "Female",
        "url": "https://www.myscheme.gov.in/"
    },

    {
        "name": "Sukanya Samriddhi Yojana",
        "description": "Savings scheme designed for the financial future of a girl child.",
        "category": "Women & Child",
        "occupation": "Woman",
        "min_age": 0,
        "max_age": 100,
        "max_income": 1500000,
        "gender": "Female",
        "url": "https://www.myscheme.gov.in/"
    },


    # -----------------------------------------------------
    # SENIOR CITIZEN
    # -----------------------------------------------------

    {
        "name": "National Social Assistance Programme",
        "description": "Social assistance for eligible elderly and vulnerable citizens.",
        "category": "Social Security",
        "occupation": "Senior Citizen",
        "min_age": 60,
        "max_age": 120,
        "max_income": 500000,
        "url": "https://nsap.nic.in/"
    },


    # -----------------------------------------------------
    # GENERAL
    # -----------------------------------------------------

    {
        "name": "Ayushman Bharat PM-JAY",
        "description": "Health coverage support for eligible families.",
        "category": "Healthcare",
        "occupation": "Other",
        "min_age": 0,
        "max_age": 120,
        "max_income": 500000,
        "url": "https://pmjay.gov.in/"
    }
]


# =========================================================
# SCHEME MATCHING FUNCTION
# =========================================================

def calculate_match(user: UserDetails, scheme: dict):

    score = 0
    reasons = []

    # -----------------------------------------------------
    # OCCUPATION
    # -----------------------------------------------------

    if scheme.get("occupation") == user.occupation:
        score += 40
        reasons.append(
            f"Matches your profile as {user.occupation}"
        )

    elif scheme.get("occupation") == "Other":
        score += 10

    else:
        return None


    # -----------------------------------------------------
    # AGE
    # -----------------------------------------------------

    min_age = scheme.get("min_age", 0)
    max_age = scheme.get("max_age", 120)

    if min_age <= user.age <= max_age:
        score += 20
        reasons.append(
            "Your age falls within the eligible range"
        )
    else:
        return None


    # -----------------------------------------------------
    # INCOME
    # -----------------------------------------------------

    max_income = scheme.get("max_income")

    if max_income is not None:

        if user.income <= max_income:
            score += 20
            reasons.append(
                "Your family income is within the limit"
            )

        else:
            return None


    # -----------------------------------------------------
    # STUDENT CATEGORY
    # -----------------------------------------------------

    if user.occupation == "Student":

        allowed_categories = scheme.get("categories")

        if allowed_categories:

            if user.category in allowed_categories:

                score += 10
                reasons.append(
                    f"Category {user.category} is eligible"
                )

            else:
                return None


        allowed_courses = scheme.get("course_types")

        if allowed_courses:

            if user.courseType in allowed_courses:

                score += 10
                reasons.append(
                    f"Your course type ({user.courseType}) matches"
                )

            else:
                return None


    # -----------------------------------------------------
    # FARMER
    # -----------------------------------------------------

    if user.occupation == "Farmer":

        if scheme.get("requires_land"):

            if user.ownsLand != "Yes":
                return None

            score += 10

            reasons.append(
                "You own agricultural land"
            )


        if user.hasKCC == "Yes":
            score += 5
            reasons.append(
                "You have a Kisan Credit Card"
            )


    # -----------------------------------------------------
    # GENDER
    # -----------------------------------------------------

    required_gender = scheme.get("gender")

    if required_gender:

        if user.gender != required_gender:
            return None

        score += 10

        reasons.append(
            "Your gender matches the scheme requirement"
        )


    return {
        "name": scheme["name"],
        "description": scheme["description"],
        "category": scheme["category"],
        "match_score": min(score, 100),
        "reasons": reasons,
        "url": scheme["url"]
    }


# =========================================================
# FIND SCHEMES
# =========================================================

@app.post("/api/find-schemes")
def find_schemes(user: UserDetails):

    matched_schemes = []

    for scheme in SCHEMES:

        result = calculate_match(user, scheme)

        if result is not None:
            matched_schemes.append(result)


    # Highest match first
    matched_schemes.sort(
        key=lambda x: x["match_score"],
        reverse=True
    )


    return {
        "message": "Scheme matching completed",
        "total_matches": len(matched_schemes),
        "schemes": matched_schemes
    }