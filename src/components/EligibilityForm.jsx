import { useState } from "react";

import FormField from "./FormField.jsx";

import {
  emptyForm,
  indianStates,
} from "../data/formOptions.js";

import "./EligibilityForm.css";


function EligibilityForm({
  onSearch,
  isLoading = false,
  selectedProfile,
  onChangeProfile,
}) {

  // =========================================
  // FORM STATE
  // =========================================

  const [form, setForm] = useState({
    ...emptyForm,

    educationLevel: "",
    percentage: "",
    category: "",
    courseType: "",

    ownsLand: "",
    landSize: "",
    farmingType: "",
    hasKCC: "",
    irrigation: "",
  });


  // =========================================
  // HANDLE INPUT CHANGE
  // =========================================

  function handleChange(event) {

    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }


  // =========================================
  // SUBMIT
  // =========================================

  function handleSubmit(event) {

    event.preventDefault();

    if (onSearch) {

      onSearch({
        ...form,

        // Profile comes from WhoAreYou
        occupation: selectedProfile,
      });

    }
  }


  // =========================================
  // PROFILE
  // =========================================

  const isStudent =
    selectedProfile === "Student";

  const isFarmer =
    selectedProfile === "Farmer";


  // =========================================
  // DON'T SHOW FORM WITHOUT PROFILE
  // =========================================

  if (!selectedProfile) {
    return null;
  }


  return (

    <section
      className="eligibility"
      aria-labelledby="eligibility-heading"
    >

      {/* =====================================
          HEADER
      ===================================== */}

      <div className="eligibility-header">

        <div className="form-top-row">

          <button
            type="button"
            className="form-back-button"
            onClick={onChangeProfile}
          >
            ← Change profile
          </button>

          <span className="form-step">
            STEP 1 OF 2
          </span>

        </div>


        {/* PROFILE HEADING */}

        <div className="profile-heading">

          <div className="profile-heading-icon">
            {isStudent ? "🎓" : "🌾"}
          </div>

          <div>

            <span className="form-profile-label">
              {isStudent
                ? "STUDENT PROFILE"
                : "FARMER PROFILE"}
            </span>

            <h2 id="eligibility-heading">
              Tell us about yourself
            </h2>

          </div>

        </div>


        <p>
          A few details will help SchemeSaathi find
          schemes that match your profile.
        </p>


        {/* PROGRESS */}

        <div className="form-progress">

          <div className="progress-track">

            <div className="progress-fill"></div>

          </div>

          <span>
            Almost there — just a few details
          </span>

        </div>

      </div>


      {/* =====================================
          FORM
      ===================================== */}

      <form
        className="eligibility-form"
        onSubmit={handleSubmit}
      >


        {/* =====================================
            BASIC INFORMATION
        ===================================== */}

        <div className="form-grid">

          <FormField
            id="age"
            label="Age"
            type="number"
            value={form.age}
            onChange={handleChange}
            placeholder="Enter your age"
          />


          <FormField
            id="state"
            label="State"
            type="select"
            options={indianStates}
            value={form.state}
            onChange={handleChange}
            placeholder="Select your state"
          />


          <FormField
            id="annualIncome"
            label="Annual family income (₹)"
            type="number"
            value={form.annualIncome}
            onChange={handleChange}
            placeholder="e.g. 250000"
          />

        </div>


        {/* =====================================
            STUDENT INFORMATION
        ===================================== */}

        {isStudent && (

          <div className="conditional-section">

            <div className="conditional-heading">

              <span className="section-label">
                STEP 2
              </span>

              <h3>
                Student information
              </h3>

              <p>
                A few additional details will help us
                find scholarships that match your profile.
              </p>

            </div>


            <div className="form-grid">

              {/* EDUCATION */}

              <FormField
                id="educationLevel"
                label="Current education level"
                type="select"
                options={[
                  "Class 11",
                  "Class 12",
                  "Undergraduate",
                  "Postgraduate",
                  "Professional course",
                ]}
                value={form.educationLevel}
                onChange={handleChange}
                placeholder="Select education level"
              />


              {/* PERCENTAGE */}

              <FormField
                id="percentage"
                label="Previous / Class XII percentage"
                type="number"
                value={form.percentage}
                onChange={handleChange}
                placeholder="e.g. 85"
              />


              {/* CATEGORY */}

              <FormField
                id="category"
                label="Social category"
                type="select"
                options={[
                  "General",
                  "OBC",
                  "SC",
                  "ST",
                  "EWS",
                  "Other",
                ]}
                value={form.category}
                onChange={handleChange}
                placeholder="Select category"
              />


              {/* COURSE TYPE */}

              <FormField
                id="courseType"
                label="Course type"
                type="select"
                options={[
                  "Regular",
                  "Distance / Correspondence",
                ]}
                value={form.courseType}
                onChange={handleChange}
                placeholder="Select course type"
              />

            </div>

          </div>

        )}


        {/* =====================================
            FARMER INFORMATION
        ===================================== */}

        {isFarmer && (

          <div className="conditional-section">

            <div className="conditional-heading">

              <span className="section-label">
                STEP 2
              </span>

              <h3>
                Farmer information
              </h3>

              <p>
                These details help us find agricultural
                schemes that may be relevant to you.
              </p>

            </div>


            <div className="form-grid">

              {/* LAND OWNERSHIP */}

              <FormField
                id="ownsLand"
                label="Do you own or cultivate agricultural land?"
                type="select"
                options={[
                  "Yes",
                  "No",
                ]}
                value={form.ownsLand}
                onChange={handleChange}
                placeholder="Select an option"
              />


              {/* LAND SIZE */}

              {form.ownsLand === "Yes" && (

                <FormField
                  id="landSize"
                  label="Approximate agricultural land size (acres)"
                  type="number"
                  value={form.landSize}
                  onChange={handleChange}
                  placeholder="Enter land size"
                />

              )}


              {/* FARMING TYPE */}

              <FormField
                id="farmingType"
                label="What type of farming do you do?"
                type="select"
                options={[
                  "Crop farming",
                  "Horticulture",
                  "Livestock",
                  "Mixed farming",
                  "Other",
                ]}
                value={form.farmingType}
                onChange={handleChange}
                placeholder="Select farming type"
              />


              {/* KCC */}

              <FormField
                id="hasKCC"
                label="Do you have an active Kisan Credit Card (KCC)?"
                type="select"
                options={[
                  "Yes",
                  "No",
                ]}
                value={form.hasKCC}
                onChange={handleChange}
                placeholder="Select an option"
              />


              {/* IRRIGATION */}

              <FormField
                id="irrigation"
                label="Do you use irrigation on your farm?"
                type="select"
                options={[
                  "Yes",
                  "No",
                ]}
                value={form.irrigation}
                onChange={handleChange}
                placeholder="Select an option"
              />

            </div>

          </div>

        )}


        {/* =====================================
            SUBMIT BUTTON
        ===================================== */}

        <button
          className="eligibility-submit"
          type="submit"
          disabled={isLoading}
        >

          {isLoading
            ? "Finding schemes..."
            : "Find Schemes →"}

        </button>

      </form>

    </section>
  );
}


export default EligibilityForm;