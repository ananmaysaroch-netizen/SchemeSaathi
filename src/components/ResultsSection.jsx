import { useState } from "react";

import "./ResultsSection.css";

function ResultsSection({
  apiResponse,
  hasSearched,
  isLoading,
  error,
}) {
  const [selectedScheme, setSelectedScheme] = useState(null);

  // =========================================
  // BEFORE SEARCH
  // =========================================

  if (!hasSearched) {
    return (
      <section className="results-section results-empty-state">

        <div className="results-empty-icon">
          ✨
        </div>

        <span className="results-eyebrow">
          SCHEME MATCHING
        </span>

        <h2>
          Your matched schemes
          <br />
          <span>will appear here.</span>
        </h2>

        <p>
          Fill in your details and let SchemeSaathi
          find government schemes that match your profile.
        </p>

      </section>
    );
  }


  // =========================================
  // LOADING
  // =========================================

  if (isLoading) {
    return (
      <section className="results-section results-loading">

        <div className="loading-orbit">

          <div className="loading-spinner"></div>

          <span>✓</span>

        </div>

        <span className="results-eyebrow">
          ANALYZING YOUR PROFILE
        </span>

        <h2>
          Finding schemes
          <span> for you...</span>
        </h2>

        <p>
          We're checking your details against
          available government schemes.
        </p>

        <div className="loading-steps">

          <div className="loading-step active">
            <span>✓</span>
            Reading your profile
          </div>

          <div className="loading-step active">
            <span>✓</span>
            Checking eligibility
          </div>

          <div className="loading-step">
            <span>•</span>
            Finding your matches
          </div>

        </div>

      </section>
    );
  }


  // =========================================
  // ERROR
  // =========================================

  if (error) {
    return (
      <section className="results-section results-error">

        <div className="error-icon">
          !
        </div>

        <span className="results-eyebrow">
          SOMETHING WENT WRONG
        </span>

        <h2>
          We couldn't find your schemes.
        </h2>

        <p className="error-message">
          {error}
        </p>

        <p className="error-help">
          Please check that the SchemeSaathi backend
          is running and try again.
        </p>

      </section>
    );
  }


  // =========================================
  // NO API RESPONSE
  // =========================================

  if (!apiResponse) {
    return (
      <section className="results-section results-empty-state">

        <div className="results-empty-icon">
          🔎
        </div>

        <h2>
          No results available yet.
        </h2>

      </section>
    );
  }


  // =========================================
  // SCHEMES
  // =========================================

  const schemes = apiResponse.schemes || [];


  // =========================================
  // NO MATCHES
  // =========================================

  if (schemes.length === 0) {
    return (
      <section className="results-section no-match-section">

        <div className="no-match-icon">
          🔎
        </div>

        <span className="results-eyebrow">
          SCHEME MATCHING
        </span>

        <h2>
          No matching schemes
          <br />
          <span>found this time.</span>
        </h2>

        <p>
          We couldn't find a scheme matching all the
          details you provided.
        </p>

        <div className="no-match-tip">

          <span>💡</span>

          <div>
            <strong>Try updating your details</strong>

            <p>
              Different income, category, education,
              land or location details may change your
              eligible schemes.
            </p>
          </div>

        </div>

      </section>
    );
  }


  // =========================================
  // RESULTS
  // =========================================

  return (
    <section className="results-section results-main">

      {/* =====================================
          HEADER
      ===================================== */}

      <div className="results-header">

        <div>

          <span className="results-eyebrow">
            ✨ YOUR SCHEME MATCHES
          </span>

          <h2>
            Schemes made
            <br />
            <span>for you.</span>
          </h2>

          <p>
            We found{" "}
            <strong>{schemes.length}</strong>{" "}
            {schemes.length === 1
              ? "scheme"
              : "schemes"}{" "}
            that match your profile.
          </p>

        </div>


        <div className="results-count">

          <strong>
            {schemes.length}
          </strong>

          <span>
            MATCHES
          </span>

        </div>

      </div>


      {/* =====================================
          MATCHING MESSAGE
      ===================================== */}

      <div className="match-banner">

        <div className="match-banner-icon">
          ✓
        </div>

        <div>

          <strong>
            Profile successfully matched
          </strong>

          <p>
            These schemes were selected based on
            the information you provided.
          </p>

        </div>

      </div>


      {/* =====================================
          SCHEME CARDS
      ===================================== */}

      <div className="scheme-list">

        {schemes.map((scheme, index) => (

          <article
            className="scheme-card"
            key={scheme.id || index}
            style={{
              "--card-index": index,
            }}
          >

            {/* CARD TOP */}

            <div className="scheme-card-top">

              <div className="scheme-category-icon">
                {getSchemeIcon(scheme)}
              </div>

              <span className="scheme-category">
                {getSchemeCategory(scheme)}
              </span>

              <span className="scheme-match">
                <span>✓</span>
                MATCHED
              </span>

            </div>


            {/* TITLE */}

            <h3>
              {scheme.name}
            </h3>


            {/* DESCRIPTION */}

            <p className="scheme-description">
              {scheme.description}
            </p>


            {/* BENEFITS */}

            {scheme.benefits && (

              <div className="scheme-benefit-box">

                <div className="benefit-icon">
                  ₹
                </div>

                <div>

                  <span>
                    KEY BENEFIT
                  </span>

                  <p>
                    {scheme.benefits}
                  </p>

                </div>

              </div>

            )}


            {/* ELIGIBILITY */}

            {scheme.important_eligibility &&
              scheme.important_eligibility.length > 0 && (

                <div className="scheme-highlights">

                  <strong>
                    Eligibility highlights
                  </strong>

                  <ul>

                    {scheme.important_eligibility
                      .slice(0, 3)
                      .map((item, itemIndex) => (

                        <li key={itemIndex}>

                          <span>✓</span>

                          {item}

                        </li>

                      ))}

                  </ul>

                </div>

              )}


            {/* CARD ACTIONS */}

            <div className="scheme-actions">

              <button
                type="button"
                className="details-button"
                onClick={() =>
                  setSelectedScheme(scheme)
                }
              >
                View Details
                <span>→</span>
              </button>


              {scheme.official_url && (

                <a
                  className="official-link"
                  href={scheme.official_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Official website ↗
                </a>

              )}

            </div>

          </article>

        ))}

      </div>


      {/* =====================================
          DETAILS MODAL
      ===================================== */}

      {selectedScheme && (

        <div
          className="scheme-modal-backdrop"
          onClick={() =>
            setSelectedScheme(null)
          }
        >

          <div
            className="scheme-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            {/* MODAL HEADER */}

            <div className="modal-header">

              <div>

                <span className="results-eyebrow">
                  SCHEME DETAILS
                </span>

                <h2>
                  {selectedScheme.name}
                </h2>

              </div>


              <button
                type="button"
                className="modal-close"
                onClick={() =>
                  setSelectedScheme(null)
                }
                aria-label="Close"
              >
                ×
              </button>

            </div>


            {/* DESCRIPTION */}

            {selectedScheme.description && (

              <div className="modal-section">

                <h3>
                  About this scheme
                </h3>

                <p>
                  {selectedScheme.description}
                </p>

              </div>

            )}


            {/* BENEFITS */}

            {selectedScheme.benefits && (

              <div className="modal-section">

                <h3>
                  💰 Benefits
                </h3>

                <p>
                  {selectedScheme.benefits}
                </p>

              </div>

            )}


            {/* ELIGIBILITY */}

            {selectedScheme.important_eligibility &&
              selectedScheme.important_eligibility.length > 0 && (

                <div className="modal-section">

                  <h3>
                    ✓ Important eligibility
                  </h3>

                  <ul>

                    {selectedScheme.important_eligibility.map(
                      (item, index) => (

                        <li key={index}>
                          {item}
                        </li>

                      )
                    )}

                  </ul>

                </div>

              )}


            {/* DOCUMENTS */}

            {selectedScheme.documents &&
              selectedScheme.documents.length > 0 && (

                <div className="modal-section">

                  <h3>
                    📄 Documents required
                  </h3>

                  <ul>

                    {selectedScheme.documents.map(
                      (document, index) => (

                        <li key={index}>
                          {document}
                        </li>

                      )
                    )}

                  </ul>

                </div>

              )}


            {/* APPLICATION */}

            {selectedScheme.application_process && (

              <div className="modal-section">

                <h3>
                  📝 How to apply
                </h3>

                <p>
                  {selectedScheme.application_process}
                </p>

              </div>

            )}


            {/* FOOTER */}

            <div className="modal-footer">

              {selectedScheme.official_url && (

                <a
                  href={selectedScheme.official_url}
                  target="_blank"
                  rel="noreferrer"
                  className="apply-button"
                >
                  Visit Official Website →
                </a>

              )}

              <button
                type="button"
                className="modal-secondary-button"
                onClick={() =>
                  setSelectedScheme(null)
                }
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </section>
  );
}


/* =========================================================
   HELPERS
   ========================================================= */

function getSchemeCategory(scheme) {

  const text = `
    ${scheme.name || ""}
    ${scheme.description || ""}
  `.toLowerCase();


  if (
    text.includes("student") ||
    text.includes("scholarship") ||
    text.includes("education")
  ) {
    return "EDUCATION";
  }


  if (
    text.includes("farmer") ||
    text.includes("kisan") ||
    text.includes("agriculture") ||
    text.includes("crop")
  ) {
    return "AGRICULTURE";
  }


  return "GOVERNMENT SUPPORT";
}


function getSchemeIcon(scheme) {

  const category =
    getSchemeCategory(scheme);


  if (category === "EDUCATION") {
    return "🎓";
  }


  if (category === "AGRICULTURE") {
    return "🌾";
  }


  return "🇮🇳";
}


export default ResultsSection;