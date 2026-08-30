from pathlib import Path
import json

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


# =========================================
# FASTAPI APP
# =========================================

app = FastAPI(title="SchemeSaathi API")


# =========================================
# CORS
# =========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================================
# SCHEMES FILE
# =========================================

BASE_DIR = Path(__file__).resolve().parent
SCHEMES_FILE = BASE_DIR / "schemes.json"


def load_schemes():
    with open(SCHEMES_FILE, "r", encoding="utf-8") as file:
        data = json.load(file)

    return data.get("schemes", [])


# =========================================
# USER DETAILS
# =========================================

class UserDetails(BaseModel):

    # Basic information
    age: int
    state: str
    income: float
    occupation: str

    # Student information
    educationLevel: str = ""
    percentage: float | None = None
    category: str = ""
    courseType: str = ""

    # Farmer information
    ownsLand: str = ""
    landSize: float | None = None
    farmingType: str = ""
    hasKCC: str = ""
    irrigation: str = ""

    # Compatibility fields
    student: bool = False
    area: str = ""
    gender: str = ""


# =========================================
# HEALTH CHECK
# =========================================

@app.get("/api/health")
def health_check():

    return {
        "status": "ok",
        "message": "SchemeSaathi backend is running",
    }


# =========================================
# FIND SCHEMES
# =========================================

@app.post("/api/find-schemes")
def find_schemes(user: UserDetails):

    schemes = load_schemes()

    matching_schemes = []


    # =====================================
    # NORMALIZE USER INFORMATION
    # =====================================

    user_occupation = user.occupation.strip().lower()

    user_state = user.state.strip().lower()

    user_area = user.area.strip().lower()

    user_gender = user.gender.strip().lower()

    user_education = user.educationLevel.strip().lower()

    user_category = user.category.strip().lower()

    user_course = user.courseType.strip().lower()

    user_owns_land = user.ownsLand.strip().lower()

    user_farming_type = user.farmingType.strip().lower()

    user_kcc = user.hasKCC.strip().lower()

    user_irrigation = user.irrigation.strip().lower()


    # =====================================
    # DETERMINE USER TYPE
    # =====================================

    is_student = (
        user_occupation == "student"
        or user.student is True
    )

    is_farmer = (
        user_occupation == "farmer"
    )


    # =====================================
    # CHECK EVERY SCHEME
    # =====================================

    for scheme in schemes:

        eligibility = scheme.get("eligibility", {})

        eligible = True


        # =================================
        # STUDENT REQUIREMENT
        # =================================

        required_student = eligibility.get("student")

        if required_student is True:

            if not is_student:
                eligible = False


        # =================================
        # FARMER REQUIREMENT
        # =================================

        required_farmer = eligibility.get("farmer")

        if required_farmer is True:

            if not is_farmer:
                eligible = False


        # =================================
        # AGE
        # =================================

        minimum_age = eligibility.get("minimum_age")

        if minimum_age is not None:

            if user.age < minimum_age:
                eligible = False


        maximum_age = eligibility.get("maximum_age")

        if maximum_age is not None:

            if user.age > maximum_age:
                eligible = False


        # =================================
        # INCOME
        # =================================

        maximum_income = eligibility.get("maximum_income")

        if maximum_income is not None:

            if user.income > maximum_income:
                eligible = False


        # =================================
        # STATE
        # =================================

        states = eligibility.get("states", [])

        if states:

            normalized_states = [
                str(state).strip().lower()
                for state in states
            ]

            if user_state not in normalized_states:
                eligible = False


        # =================================
        # OCCUPATION
        # =================================

        occupations = eligibility.get("occupations", [])

        if occupations:

            normalized_occupations = [
                str(occupation).strip().lower()
                for occupation in occupations
            ]

            if user_occupation not in normalized_occupations:
                eligible = False


        # =================================
        # AREA
        # =================================

        areas = eligibility.get("areas", [])

        if areas:

            normalized_areas = [
                str(area).strip().lower()
                for area in areas
            ]

            if user_area not in normalized_areas:
                eligible = False


        # =================================
        # GENDER
        # =================================

        genders = eligibility.get("genders", [])

        if genders:

            normalized_genders = [
                str(gender).strip().lower()
                for gender in genders
            ]

            if user_gender not in normalized_genders:
                eligible = False


        # =================================
        # STUDENT EDUCATION
        # =================================

        education_levels = eligibility.get(
            "education_levels",
            []
        )

        if education_levels:

            normalized_education_levels = [
                str(level).strip().lower()
                for level in education_levels
            ]

            if user_education not in normalized_education_levels:
                eligible = False


        # =================================
        # STUDENT PERCENTAGE
        # =================================

        minimum_percentage = eligibility.get(
            "minimum_percentage"
        )

        if minimum_percentage is not None:

            if user.percentage is None:

                eligible = False

            elif user.percentage < minimum_percentage:

                eligible = False


        # =================================
        # STUDENT CATEGORY
        # =================================

        categories = eligibility.get(
            "categories",
            []
        )

        if categories:

            normalized_categories = [
                str(category).strip().lower()
                for category in categories
            ]

            if user_category not in normalized_categories:
                eligible = False


        # =================================
        # STUDENT COURSE TYPE
        # =================================

        course_types = eligibility.get(
            "course_types",
            []
        )

        if course_types:

            normalized_course_types = [
                str(course).strip().lower()
                for course in course_types
            ]

            if user_course not in normalized_course_types:
                eligible = False


        # =================================
        # FARMER LAND OWNERSHIP
        # =================================

        required_owns_land = eligibility.get(
            "owns_land"
        )

        if required_owns_land is not None:

            if user_owns_land != str(
                required_owns_land
            ).strip().lower():

                eligible = False


        # =================================
        # FARMER LAND SIZE
        # =================================

        minimum_land_size = eligibility.get(
            "minimum_land_size"
        )

        if minimum_land_size is not None:

            if user.landSize is None:

                eligible = False

            elif user.landSize < minimum_land_size:

                eligible = False


        maximum_land_size = eligibility.get(
            "maximum_land_size"
        )

        if maximum_land_size is not None:

            if user.landSize is None:

                eligible = False

            elif user.landSize > maximum_land_size:

                eligible = False


        # =================================
        # FARMING TYPE
        # =================================

        farming_types = eligibility.get(
            "farming_types",
            []
        )

        if farming_types:

            normalized_farming_types = [
                str(farming_type).strip().lower()
                for farming_type in farming_types
            ]

            if user_farming_type not in normalized_farming_types:
                eligible = False


        # =================================
        # KCC REQUIREMENT
        # =================================

        required_kcc = eligibility.get(
            "has_kcc"
        )

        if required_kcc is not None:

            if user_kcc != str(
                required_kcc
            ).strip().lower():

                eligible = False


        # =================================
        # IRRIGATION REQUIREMENT
        # =================================

        required_irrigation = eligibility.get(
            "irrigation"
        )

        if required_irrigation is not None:

            if user_irrigation != str(
                required_irrigation
            ).strip().lower():

                eligible = False


        # =================================
        # ADD MATCH
        # =================================

        if eligible:

            matching_schemes.append(
                {
                    "id": scheme.get("id"),

                    "name": scheme.get("name"),

                    "description": scheme.get(
                        "description"
                    ),

                    "benefits": scheme.get(
                        "benefits"
                    ),

                    "documents": scheme.get(
                        "documents",
                        []
                    ),

                    "application_process": scheme.get(
                        "application_process"
                    ),

                    "official_url": scheme.get(
                        "official_url"
                    ),

                    "source_name": scheme.get(
                        "source_name"
                    ),

                    "important_eligibility": scheme.get(
                        "important_eligibility",
                        []
                    ),
                }
            )


    # =====================================
    # RESPONSE
    # =====================================

    return {
        "message": "Scheme matching completed",

        "total_matches": len(
            matching_schemes
        ),

        "schemes": matching_schemes,
    }