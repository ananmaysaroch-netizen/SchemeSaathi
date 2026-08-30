import "./WhoAreYou.css";

function WhoAreYou({ onSelect }) {
  const profiles = [
    {
      id: "Student",
      icon: "🎓",
      title: "Student",
      description: "Looking for scholarships, education support and student schemes.",
    },
    {
      id: "Farmer",
      icon: "🌾",
      title: "Farmer",
      description: "Find agriculture, farming, loan and subsidy schemes.",
    },
    {
      id: "Job Seeker",
      icon: "💼",
      title: "Job Seeker",
      description: "Discover employment, skill development and career schemes.",
    },
    {
      id: "Woman",
      icon: "👩",
      title: "Woman",
      description: "Find schemes focused on women empowerment and support.",
    },
    {
      id: "Senior Citizen",
      icon: "👴",
      title: "Senior Citizen",
      description: "Explore pension, healthcare and welfare schemes.",
    },
    {
      id: "Other",
      icon: "👤",
      title: "Other",
      description: "Find government schemes based on your personal details.",
    },
  ];

  return (
    <section className="who-section" id="who-section">
      <div className="who-container">

        <div className="who-heading">
          <span className="section-badge">
            STEP 1
          </span>

          <h2>
            Who are you?
          </h2>

          <p>
            Choose the option that best describes you.
            We'll personalize your scheme recommendations.
          </p>
        </div>

        <div className="profile-grid">
          {profiles.map((profile) => (
            <button
              key={profile.id}
              type="button"
              className="profile-card"
              onClick={() => onSelect(profile.id)}
            >
              <div className="profile-icon">
                {profile.icon}
              </div>

              <div className="profile-content">
                <h3>{profile.title}</h3>

                <p>
                  {profile.description}
                </p>
              </div>

              <span className="profile-arrow">
                →
              </span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhoAreYou;