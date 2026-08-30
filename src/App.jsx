import { useState } from "react";

import Navbar from "./components/Navbar.jsx";
import WhoAreYou from "./components/WhoAreYou.jsx";
import EligibilityForm from "./components/EligibilityForm.jsx";
import ResultsSection from "./components/ResultsSection.jsx";
import HeroSlider from "./components/HeroSlider.jsx";

import "./App.css";

const FIND_SCHEMES_URL =
  "https://schemesaathi-x277.onrender.com/api/find-schemes";

function App() {
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [apiResponse, setApiResponse] = useState(null);

  // ================================
  // PROFILE SELECTION
  // ================================
  function handleProfileSelect(profile) {
    console.log("Selected profile:", profile);

    setSelectedProfile(profile);
    setHasSearched(false);
    setApiResponse(null);
    setError("");

    setTimeout(() => {
      document
        .querySelector("#eligibility")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 100);
  }

  // ================================
  // SEARCH SCHEMES
  // ================================
  async function handleSearch(form) {
    setHasSearched(true);
    setIsLoading(true);
    setError("");
    setApiResponse(null);

    const payload = {
      age: Number(form.age),
      state: form.state,
      income: Number(form.annualIncome),

      occupation: selectedProfile,

      educationLevel: form.educationLevel || "",

      percentage: form.percentage
        ? Number(form.percentage)
        : null,

      category: form.category || "",
      courseType: form.courseType || "",

      ownsLand: form.ownsLand || "",

      landSize: form.landSize
        ? Number(form.landSize)
        : null,

      farmingType: form.farmingType || "",
      hasKCC: form.hasKCC || "",
      irrigation: form.irrigation || "",

      student: selectedProfile === "Student",

      area: form.location || "",

      gender: form.gender || "",
    };

    console.log("Sending scheme request:", payload);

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

      // Scroll to results
      setTimeout(() => {
        document
          .querySelector(".results-section")
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
      }, 100);
    } catch (err) {
      console.error("Scheme search error:", err);

      setError(
        "Could not reach the SchemeSaathi backend. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  // ================================
  // CHANGE PROFILE
  // ================================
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

  // ================================
  // GET STARTED
  // ================================
  function handleGetStarted() {
    document
      .querySelector("#who-section")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }

  // ================================
  // UI
  // ================================
  return (
    <div className="app">
      <Navbar />

      <main>
        {/* ==========================
            HERO
        ========================== */}
        <section className="hero">
          <div className="hero-copy">
            <h1>
              Find government
              <br />
              schemes{" "}
              <span>made for you.</span>
            </h1>

            <p>
              Share a few details about yourself.
              SchemeSaathi will match you with
              relevant government schemes.
            </p>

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

            <div className="hero-actions">
              <button
                type="button"
                className="primary-button"
                onClick={handleGetStarted}
              >
                Get Started →
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={handleGetStarted}
              >
                See How It Works
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <HeroSlider />
          </div>
        </section>

        {/* ==========================
            STEP 1 - WHO ARE YOU
        ========================== */}
        {!selectedProfile && !hasSearched && (
          <WhoAreYou
            onSelect={handleProfileSelect}
          />
        )}

        {/* ==========================
            STEP 2 - DETAILS
        ========================== */}
        {selectedProfile && (
          <EligibilityForm
            onSearch={handleSearch}
            isLoading={isLoading}
            selectedProfile={selectedProfile}
            onChangeProfile={handleChangeProfile}
          />
        )}

        {/* ==========================
            RESULTS
        ========================== */}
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