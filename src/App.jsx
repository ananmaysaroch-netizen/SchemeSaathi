import { useState } from "react";

import Navbar from "./components/Navbar.jsx";
import EligibilityForm from "./components/EligibilityForm.jsx";
import ResultsSection from "./components/ResultsSection.jsx";
import HeroSlider from "./components/HeroSlider.jsx";
import WhoAreYou from "./components/WhoAreYou.jsx";

import "./App.css";


const FIND_SCHEMES_URL =
  "http://127.0.0.1:8000/api/find-schemes";


function App() {

  // =========================================
  // APPLICATION STATE
  // =========================================

  const [selectedProfile, setSelectedProfile] =
    useState(null);

  const [hasSearched, setHasSearched] =
    useState(false);

  const [isLoading, setIsLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [apiResponse, setApiResponse] =
    useState(null);


  // =========================================
  // PROFILE SELECTION
  // =========================================

  function handleProfileSelect(profile) {

    console.log("Selected profile:", profile);

    setSelectedProfile(profile);

    // Scroll to details form
    setTimeout(() => {

      document
        .querySelector(".eligibility")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

    }, 100);
  }


  // =========================================
  // FIND SCHEMES
  // =========================================

  async function handleSearch(form) {

    setHasSearched(true);

    setIsLoading(true);

    setError("");

    setApiResponse(null);


    // =======================================
    // BACKEND PAYLOAD
    // =======================================

    const payload = {

      // BASIC INFORMATION

      age: Number(form.age),

      state: form.state,

      income: Number(form.annualIncome),

      // IMPORTANT:
      // Profile comes from WhoAreYou

      occupation: selectedProfile,


      // STUDENT INFORMATION

      educationLevel:
        form.educationLevel || "",

      percentage:
        form.percentage
          ? Number(form.percentage)
          : null,

      category:
        form.category || "",

      courseType:
        form.courseType || "",


      // FARMER INFORMATION

      ownsLand:
        form.ownsLand || "",

      landSize:
        form.landSize
          ? Number(form.landSize)
          : null,

      farmingType:
        form.farmingType || "",

      hasKCC:
        form.hasKCC || "",

      irrigation:
        form.irrigation || "",


      // COMPATIBILITY

      student:
        selectedProfile === "Student",

      area:
        form.location || "",

      gender:
        form.gender || "Prefer not to say",
    };


    console.log(
      "Sending scheme request:",
      payload
    );


    // =======================================
    // API REQUEST
    // =======================================

    try {

      const response = await fetch(
        FIND_SCHEMES_URL,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body:
            JSON.stringify(payload),
        }
      );


      if (!response.ok) {

        throw new Error(
          `Backend returned ${response.status}`
        );

      }


      const data =
        await response.json();


      console.log(
        "Scheme response:",
        data
      );


      setApiResponse(data);

    }

    catch (err) {

      console.error(
        "Scheme search error:",
        err
      );


      setError(
        "Could not reach the SchemeSaathi backend. Make sure it is running at http://127.0.0.1:8000."
      );

    }

    finally {

      setIsLoading(false);

    }

  }


  // =========================================
  // CHANGE PROFILE
  // =========================================

  function handleChangeProfile() {

    setSelectedProfile(null);

    setHasSearched(false);

    setApiResponse(null);

    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  }


  // =========================================
  // UI
  // =========================================

  return (

    <div className="app">

      <Navbar />


      <main>


        {/* ===================================
            HERO
        =================================== */}

        <section className="hero">

          <div className="hero-copy">

            <h1>

              Find government

              <br />

              schemes{" "}

              <span>
                made for you.
              </span>

            </h1>


            <p>

              Share a few details about yourself.
              SchemeSaathi will match you with
              relevant government schemes.

            </p>


            {/* HERO BENEFITS */}

            <div className="hero-benefits">

              <div className="hero-benefit">
                <span>✓</span>
                Personalized for You
              </div>

              <div className="hero-benefit">
                <span>✓</span>
                Trusted Information
              </div>

              <div className="hero-benefit">
                <span>✓</span>
                100% Free to Use
              </div>

              <div className="hero-benefit">
                <span>✓</span>
                Easy Scheme Matching
              </div>

            </div>


            {/* HERO ACTIONS */}

            <div className="hero-actions">

              <button
                type="button"
                className="primary-button"
                onClick={() => {

                  document
                    .querySelector(".who-section")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    });

                }}
              >

                Get Started →

              </button>


              <button
                type="button"
                className="secondary-button"
                onClick={() => {

                  document
                    .querySelector(".who-section")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    });

                }}
              >

                See How It Works

              </button>

            </div>

          </div>


          {/* HERO SLIDER */}

          <div className="hero-visual">

            <HeroSlider />

          </div>

        </section>


        {/* ===================================
            WHO ARE YOU
        =================================== */}

        {!selectedProfile && !hasSearched && (

          <WhoAreYou
            onSelect={handleProfileSelect}
          />

        )}


        {/* ===================================
            DETAILS FORM
        =================================== */}

        <EligibilityForm

          onSearch={handleSearch}

          isLoading={isLoading}

          selectedProfile={selectedProfile}

          onChangeProfile={handleChangeProfile}

        />


        {/* ===================================
            RESULTS
        =================================== */}

        <ResultsSection

          hasSearched={hasSearched}

          isLoading={isLoading}

          error={error}

          apiResponse={apiResponse}

        />

      </main>

    </div>
  );
}


export default App;