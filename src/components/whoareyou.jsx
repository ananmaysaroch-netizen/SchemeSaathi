import "./WhoAreYou.css";

function WhoAreYou({ onSelect }) {
  return (
    <section className="who-section">
      <div className="who-heading">
        <span>SCHEME MATCHING</span>

        <h2>
          Find schemes made
          <br />
          <strong>for you.</strong>
        </h2>

        <p>
          Tell us who you are and we'll help you discover
          government schemes that match your profile.
        </p>
      </div>

      <div className="profile-cards">

        {/* FARMER */}
        <button
          type="button"
          className="profile-card farmer-card"
          onClick={() => onSelect("Farmer")}
        >
          <div className="profile-glow"></div>

          <div className="profile-icon">
            🌾
          </div>

          <div className="profile-card-content">
            <span className="profile-label">
              AGRICULTURE
            </span>

            <h3>I'm a Farmer</h3>

            <p>
              Find farming, financial and agricultural
              support schemes.
            </p>

            <span className="profile-arrow">
              Explore schemes <span>→</span>
            </span>
          </div>
        </button>


        {/* STUDENT */}
        <button
          type="button"
          className="profile-card student-card"
          onClick={() => onSelect("Student")}
        >
          <div className="profile-glow"></div>

          <div className="profile-icon">
            🎓
          </div>

          <div className="profile-card-content">
            <span className="profile-label">
              EDUCATION
            </span>

            <h3>I'm a Student</h3>

            <p>
              Discover scholarships and education
              opportunities made for you.
            </p>

            <span className="profile-arrow">
              Explore schemes <span>→</span>
            </span>
          </div>
        </button>

      </div>
    </section>
  );
}

export default WhoAreYou;