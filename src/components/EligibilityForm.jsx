import { useState } from "react";
import "./EligibilityForm.css";

function EligibilityForm({
  onSearch,
  isLoading,
  selectedProfile,
  onChangeProfile,
}) {
  const [form, setForm] = useState({
    // Basic information
    age: "",
    state: "",
    annualIncome: "",
    gender: "",
    location: "",

    // Student information
    educationLevel: "",
    percentage: "",
    category: "",
    courseType: "",

    // Farmer information
    ownsLand: "",
    landSize: "",
    farmingType: "",
    hasKCC: "",
    irrigation: "",
  });

  // =====================================================
  // HANDLE INPUT CHANGE
  // =====================================================

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // =====================================================
  // HANDLE FORM SUBMIT
  // =====================================================

  function handleSubmit(event) {
    event.preventDefault();

    // Basic validation
    if (!form.age || !form.state || !form.annualIncome) {
      alert("Please fill in Age, State and Annual Family Income.");
      return;
    }

    // Student validation
    if (selectedProfile === "Student") {
      if (!form.educationLevel) {
        alert("Please select your Education Level.");
        return;
      }

      if (!form.category) {
        alert("Please select your Category.");
        return;
      }

      if (!form.courseType) {
        alert("Please select your Course Type.");
        return;
      }
    }

    // Farmer validation
    if (selectedProfile === "Farmer") {
      if (!form.ownsLand) {
        alert("Please select whether you own agricultural land.");
        return;
      }

      if (!form.farmingType) {
        alert("Please select your Farming Type.");
        return;
      }

      if (!form.hasKCC) {
        alert("Please select whether you have KCC.");
        return;
      }

      if (!form.irrigation) {
        alert("Please select your irrigation status.");
        return;
      }
    }

    console.log("Submitting eligibility form:", form);

    onSearch(form);
  }

  // =====================================================
  // NO PROFILE SELECTED
  // =====================================================

  if (!selectedProfile) {
    return null;
  }

  return (
    <section className="eligibility" id="eligibility">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="eligibility-header">

        <span className="section-badge">
          STEP 2
        </span>

        <h2>
          Tell us a little about yourself
        </h2>

        <p>
          These details help SchemeSaathi find government
          schemes that are relevant to your profile.
        </p>

        {/* SELECTED PROFILE */}

        <div className="selected-profile">

          <span>
            Selected profile:
          </span>

          <strong>
            {selectedProfile}
          </strong>

          <button
            type="button"
            className="change-profile-button"
            onClick={onChangeProfile}
          >
            Change
          </button>

        </div>

      </div>


      {/* =================================================
          FORM
      ================================================= */}

      <form onSubmit={handleSubmit}>

        {/* =================================================
            BASIC INFORMATION
        ================================================= */}

        <div className="form-section">

          <h3>
            Basic Information
          </h3>

          <div className="form-grid">

            {/* AGE */}

            <div className="form-field">

              <label htmlFor="age">
                Age
              </label>

              <input
                id="age"
                name="age"
                type="number"
                min="1"
                max="120"
                value={form.age}
                onChange={handleChange}
                placeholder="Enter your age"
                required
              />

            </div>


            {/* STATE */}

            <div className="form-field">

              <label htmlFor="state">
                State
              </label>

              <select
                id="state"
                name="state"
                value={form.state}
                onChange={handleChange}
                required
              >

                <option value="">
                  Select your state
                </option>

                <option value="Andhra Pradesh">
                  Andhra Pradesh
                </option>

                <option value="Arunachal Pradesh">
                  Arunachal Pradesh
                </option>

                <option value="Assam">
                  Assam
                </option>

                <option value="Bihar">
                  Bihar
                </option>

                <option value="Chandigarh">
                  Chandigarh
                </option>

                <option value="Chhattisgarh">
                  Chhattisgarh
                </option>

                <option value="Delhi">
                  Delhi
                </option>

                <option value="Goa">
                  Goa
                </option>

                <option value="Gujarat">
                  Gujarat
                </option>

                <option value="Haryana">
                  Haryana
                </option>

                <option value="Himachal Pradesh">
                  Himachal Pradesh
                </option>

                <option value="Jammu and Kashmir">
                  Jammu and Kashmir
                </option>

                <option value="Jharkhand">
                  Jharkhand
                </option>

                <option value="Karnataka">
                  Karnataka
                </option>

                <option value="Kerala">
                  Kerala
                </option>

                <option value="Madhya Pradesh">
                  Madhya Pradesh
                </option>

                <option value="Maharashtra">
                  Maharashtra
                </option>

                <option value="Manipur">
                  Manipur
                </option>

                <option value="Meghalaya">
                  Meghalaya
                </option>

                <option value="Mizoram">
                  Mizoram
                </option>

                <option value="Nagaland">
                  Nagaland
                </option>

                <option value="Odisha">
                  Odisha
                </option>

                <option value="Punjab">
                  Punjab
                </option>

                <option value="Rajasthan">
                  Rajasthan
                </option>

                <option value="Sikkim">
                  Sikkim
                </option>

                <option value="Tamil Nadu">
                  Tamil Nadu
                </option>

                <option value="Telangana">
                  Telangana
                </option>

                <option value="Tripura">
                  Tripura
                </option>

                <option value="Uttar Pradesh">
                  Uttar Pradesh
                </option>

                <option value="Uttarakhand">
                  Uttarakhand
                </option>

                <option value="West Bengal">
                  West Bengal
                </option>

              </select>

            </div>


            {/* ANNUAL INCOME */}

            <div className="form-field">

              <label htmlFor="annualIncome">
                Annual Family Income
              </label>

              <input
                id="annualIncome"
                name="annualIncome"
                type="number"
                min="0"
                value={form.annualIncome}
                onChange={handleChange}
                placeholder="e.g. 250000"
                required
              />

            </div>


            {/* GENDER */}

            <div className="form-field">

              <label htmlFor="gender">
                Gender
              </label>

              <select
                id="gender"
                name="gender"
                value={form.gender}
                onChange={handleChange}
              >

                <option value="">
                  Prefer not to say
                </option>

                <option value="Male">
                  Male
                </option>

                <option value="Female">
                  Female
                </option>

                <option value="Other">
                  Other
                </option>

              </select>

            </div>


            {/* AREA */}

            <div className="form-field">

              <label htmlFor="location">
                Area
              </label>

              <select
                id="location"
                name="location"
                value={form.location}
                onChange={handleChange}
              >

                <option value="">
                  Select area
                </option>

                <option value="Urban">
                  Urban
                </option>

                <option value="Rural">
                  Rural
                </option>

              </select>

            </div>

          </div>

        </div>


        {/* =================================================
            STUDENT INFORMATION
        ================================================= */}

        {selectedProfile === "Student" && (

          <div className="form-section profile-specific">

            <h3>
              Student Information
            </h3>

            <div className="form-grid">

              {/* EDUCATION LEVEL */}

              <div className="form-field">

                <label htmlFor="educationLevel">
                  Education Level
                </label>

                <select
                  id="educationLevel"
                  name="educationLevel"
                  value={form.educationLevel}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select education level
                  </option>

                  <option value="School">
                    School
                  </option>

                  <option value="12th">
                    Class 12
                  </option>

                  <option value="Diploma">
                    Diploma
                  </option>

                  <option value="Undergraduate">
                    Undergraduate
                  </option>

                  <option value="Postgraduate">
                    Postgraduate
                  </option>

                  <option value="PhD">
                    PhD
                  </option>

                </select>

              </div>


              {/* PERCENTAGE */}

              <div className="form-field">

                <label htmlFor="percentage">
                  Percentage
                </label>

                <input
                  id="percentage"
                  name="percentage"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={form.percentage}
                  onChange={handleChange}
                  placeholder="e.g. 82"
                />

              </div>


              {/* CATEGORY */}

              <div className="form-field">

                <label htmlFor="category">
                  Category
                </label>

                <select
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select category
                  </option>

                  <option value="General">
                    General
                  </option>

                  <option value="OBC">
                    OBC
                  </option>

                  <option value="SC">
                    SC
                  </option>

                  <option value="ST">
                    ST
                  </option>

                  <option value="EWS">
                    EWS
                  </option>

                </select>

              </div>


              {/* COURSE TYPE */}

              <div className="form-field">

                <label htmlFor="courseType">
                  Course Type
                </label>

                <select
                  id="courseType"
                  name="courseType"
                  value={form.courseType}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select course type
                  </option>

                  <option value="Engineering">
                    Engineering
                  </option>

                  <option value="Medical">
                    Medical
                  </option>

                  <option value="Arts">
                    Arts
                  </option>

                  <option value="Commerce">
                    Commerce
                  </option>

                  <option value="Science">
                    Science
                  </option>

                  <option value="Management">
                    Management
                  </option>

                  <option value="Other">
                    Other
                  </option>

                </select>

              </div>

            </div>

          </div>

        )}


        {/* =================================================
            FARMER INFORMATION
        ================================================= */}

        {selectedProfile === "Farmer" && (

          <div className="form-section profile-specific">

            <h3>
              Farmer Information
            </h3>

            <div className="form-grid">

              {/* OWNS LAND */}

              <div className="form-field">

                <label htmlFor="ownsLand">
                  Do you own agricultural land?
                </label>

                <select
                  id="ownsLand"
                  name="ownsLand"
                  value={form.ownsLand}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select
                  </option>

                  <option value="Yes">
                    Yes
                  </option>

                  <option value="No">
                    No
                  </option>

                </select>

              </div>


              {/* LAND SIZE */}

              <div className="form-field">

                <label htmlFor="landSize">
                  Land Size (acres)
                </label>

                <input
                  id="landSize"
                  name="landSize"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.landSize}
                  onChange={handleChange}
                  placeholder="e.g. 2.5"
                />

              </div>


              {/* FARMING TYPE */}

              <div className="form-field">

                <label htmlFor="farmingType">
                  Farming Type
                </label>

                <select
                  id="farmingType"
                  name="farmingType"
                  value={form.farmingType}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select farming type
                  </option>

                  <option value="Crop">
                    Crop Farming
                  </option>

                  <option value="Dairy">
                    Dairy
                  </option>

                  <option value="Horticulture">
                    Horticulture
                  </option>

                  <option value="Mixed">
                    Mixed Farming
                  </option>

                  <option value="Other">
                    Other
                  </option>

                </select>

              </div>


              {/* KCC */}

              <div className="form-field">

                <label htmlFor="hasKCC">
                  Do you have KCC?
                </label>

                <select
                  id="hasKCC"
                  name="hasKCC"
                  value={form.hasKCC}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select
                  </option>

                  <option value="Yes">
                    Yes
                  </option>

                  <option value="No">
                    No
                  </option>

                </select>

              </div>


              {/* IRRIGATION */}

              <div className="form-field">

                <label htmlFor="irrigation">
                  Irrigation Available
                </label>

                <select
                  id="irrigation"
                  name="irrigation"
                  value={form.irrigation}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select
                  </option>

                  <option value="Yes">
                    Yes
                  </option>

                  <option value="No">
                    No
                  </option>

                </select>

              </div>

            </div>

          </div>

        )}


        {/* =================================================
            SUBMIT
        ================================================= */}

        <div className="form-actions">

          <button
            type="submit"
            className="find-schemes-button"
            disabled={isLoading}
          >

            {isLoading
              ? "Finding Schemes..."
              : "Find My Schemes →"}

          </button>

        </div>

      </form>

    </section>
  );
}

export default EligibilityForm;