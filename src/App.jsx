import { useState } from "react";

import Navbar from "./components/Navbar.jsx";
import WhoAreYou from "./components/WhoAreYou.jsx";
import EligibilityForm from "./components/EligibilityForm.jsx";
import ResultsSection from "./components/ResultsSection.jsx";
import HeroSlider from "./components/HeroSlider.jsx";

import "./App.css";

// ======================================================
// BACKEND API
// ======================================================

const FIND_SCHEMES_URL =
  "https://schemesaathi-x277.onrender.com/api/find-schemes";

function App() {
  // ======================================================
  // APPLICATION STATE
  // ======================================================

  const [selectedProfile, setSelectedProfile] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [apiResponse, setApiResponse] = useState(null);

  // ======================================================
  // STEP 1: PROFILE SELECTION
  // ======================================================

  function handleProfileSelect(profile) {
    console.log("Selected profile:", profile);

    setSelectedProfile(profile);
    setHasSearched(false);
    setApiResponse(null);
    setError("");

    // Scroll to the eligibility form
    setTimeout(() => {
      document
        .querySelector("#eligibility")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 100);
  }

  // ======================================================
  // STEP 2: FIND SCHEMES
  // ======================================================

  async function handleSearch(form) {
    console.log("Form received from EligibilityForm:", form);

    setHasSearched(true);
    setIsLoading(true);
    setError("");
    setApiResponse(null);

    // ====================================================
    // CREATE BACKEND PAYLOAD
    // ====================================================

    const payload = {
      // Basic information
      age: Number(form.age) || 0,
      state: form.state || "",
      income: Number(form.annualIncome) || 0,

      // Selected profile
      occupation: selectedProfile || "",

      // Student information
      educationLevel: form.educationLevel || "",

      percentage:
        form.percentage !== "" &&
        form.percentage !== undefined &&
        form.percentage !== null
          ? Number(form.percentage)
          : null,

      category: form.category || "",
      courseType: form.courseType || "",

      // Farmer information
      ownsLand: form.ownsLand || "",

      landSize:
        form.landSize !== "" &&
        form.landSize !== undefined &&
        form.landSize !== null
          ? Number(form.landSize)
          : null,

      farmingType: form.farmingType || "",
      hasKCC: form.hasKCC || "",
      irrigation: form.irrigation || "",

      // Compatibility fields
      student: selectedProfile === "Student",
      area: form.location || "",
      gender: form.gender || "Prefer not to say",
    };

    console.log("Sending payload to backend:");
    console.log(payload);

    // ====================================================
    // SEND REQUEST
    // ====================================================

    try {
      const response = await fetch(FIND_SCHEMES_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify(payload),
      });

      console.log("Backend status:", response.status);

      // Try to read the response even if the status is an error
      const data = await response.json();

      console.log("Backend response:", data);

      // ==================================================
      // HANDLE BACKEND ERROR
      // ==================================================

      if (!response.ok) {
        const backendMessage =
          data?.detail ||
          data?.message ||
          `Backend returned status ${response.status}`;

        throw new Error(backendMessage);
      }

      // ==================================================
      // SUCCESS
      // ==================================================

      setApiResponse(data);
      setError("");

      // Scroll to results
      setTimeout(() => {
        document
          .querySelector("#results")
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
      }, 150);
    } catch (err) {
      console.error("Scheme search error:", err);

      setApiResponse(null);

      setError(
        err.message ||
          "Could not connect to the SchemeSaathi backend."
      );
    } finally {
      setIsLoading(false);
    }
  }

  // ======================================================
  // CHANGE PROFILE
  // ======================================================

  function handleChangeProfile() {
    console.log("Changing profile");

    setSelectedProfile(null);
    setHasSearched(false);
    setApiResponse(null);
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  // ======================================================
  // GET STARTED
  // ======================================================

  function handleGetStarted() {
    document
      .querySelector("#who-section")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }

  // ======================================================
  // UI
  // ======================================================

  return (
    <div className="app">
      <Navbar />

      <main>

        {/* =================================================
            HERO
        ================================================= */}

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

          {/* HERO SLIDER */}

          <div className="hero-visual">
            <HeroSlider />
          </div>
        </section>


        {/* =================================================
            STEP 1
            WHO ARE YOU?
        ================================================= */}

        {!selectedProfile && !hasSearched && (
          <section id="who-section">
            <WhoAreYou
              onSelect={handleProfileSelect}
            />
          </section>
        )}


        {/* =================================================
            STEP 2
            ELIGIBILITY DETAILS
        ================================================= */}

        {selectedProfile && !hasSearched && (
          <section id="eligibility">
            <EligibilityForm
              onSearch={handleSearch}
              isLoading={isLoading}
              selectedProfile={selectedProfile}
              onChangeProfile={handleChangeProfile}
            />
          </section>
        )}


        {/* =================================================
            RESULTS
        ================================================= */}

        {(hasSearched || isLoading || error) && (
          <section id="results">
            <ResultsSection
              hasSearched={hasSearched}
              isLoading={isLoading}
              error={error}
              apiResponse={apiResponse}
            />
          </section>
        )}

      </main>
    </div>
  );
}

export default App;