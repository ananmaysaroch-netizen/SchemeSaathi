import { useState } from "react";

import Navbar from "./components/Navbar.jsx";
import EligibilityForm from "./components/EligibilityForm.jsx";
import ResultsSection from "./components/ResultsSection.jsx";
import HeroSlider from "./components/HeroSlider.jsx";
import WhoAreYou from "./components/WhoAreYou.jsx";

import "./App.css";

const FIND_SCHEMES_URL =
  "https://schemesaathi-x277.onrender.com/api/find-schemes";

function App() {
  // =========================================
  // APPLICATION STATE
  // =========================================

  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [apiResponse, setApiResponse] = useState(null);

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
      state: form.state || "",
      income: Number(form.annualIncome),
      occupation: form.occupation || "",

      // STUDENT INFORMATION
      educationLevel: form.educationLevel || "",

      percentage: form.percentage
        ? Number(form.percentage)
        : null,

      category: form.category || "",
      courseType: form.courseType || "",

      // FARMER INFORMATION
      ownsLand: form.ownsLand || "",

      landSize: form.landSize
        ? Number(form.landSize)
        : null,

      farmingType: form.farmingType || "",
      hasKCC: form.hasKCC || "",
      irrigation: form.irrigation || "",

      // COMPATIBILITY
      student: form.occupation === "Student",

      area: form.location || "",

      gender: form.gender || "Prefer not to say",
    };

    console.log("Sending scheme request:", payload);

    // =======================================
    // API REQUEST
    // =======================================

    try {
      const response = await fetch(FIND_SCHEMES_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(
          `Backend returned ${response.status}`
        );
      }

      const data = await response.json();

      console.log("Scheme response:", data);

      setApiResponse(data);
    } catch (err) {
      console.error("Scheme search error:", err);

      setError(
        "Could not reach the SchemeSaathi backend. Please try again later."
      );
    } finally {
      setIsLoading(false);
    }
  }

  // =========================================
  // UI
  // =========================================

  return (
    <div className="app">
      <Navbar />

      <main>

        {/* ===================================
            HERO SECTION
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

            {/* HERO BUTTONS */}

            <div className="hero-actions">

              <button
                type="button"
                className="primary-button"
                onClick={() => {
                  document
                    .querySelector(".eligibility")
                    ?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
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
                    .querySelector(".eligibility")
                    ?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                }}
              >
                See How It Works
              </button>

            </div>

          </div>

          {/* ===================================
              HERO SLIDER
          =================================== */}

          <div className="hero-visual">
            <HeroSlider />
          </div>

        </section>

        {/* ===================================
            ELIGIBILITY FORM
        =================================== */}

        <EligibilityForm
          onSearch={handleSearch}
          isLoading={isLoading}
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