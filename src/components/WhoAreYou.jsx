import "./WhoAreYou.css";

function WhoAreYou({ onSelect }) {
  const profiles = [
    {
      id: "Student",
      icon: "🎓",
      title: "Student",
      description:
        "Find scholarships, education support and student schemes.",
    },
    {
      id: "Farmer",
      icon: "🌾",
      title: "Farmer",
      description:
        "Find agriculture, farming, loan and subsidy schemes.",
    },
    {
      id: "Job Seeker",
      icon: "💼",
      title: "Job Seeker",
      description:
        "Discover employment and skill development schemes.",
    },
    {
      id: "Woman",
      icon: "👩",
      title: "Woman",
      description:
        "Explore women empowerment and support schemes.",
    },
    {
      id: "Senior Citizen",
      icon: "👴",
      title: "Senior Citizen",
      description:
        "Explore pension, healthcare and welfare schemes.",
    },
    {
      id: "Other",
      icon: "👤",
      title: "Other",
      description:
        "Find schemes based on your personal details.",
    },
  ];

  function handleProfileClick(profile) {
    console.log("Profile selected:", profile.id);

    if (typeof onSelect === "function") {
      onSelect(profile.id);
    }
  }

  return (
    <section className="who-section" id="who-section">
      <div className="who-container">

        {/* HEADER */}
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

        {/* PROFILE CARDS */}
        <div className="profile-grid">

          {profiles.map((profile) => (
            <button
              key={profile.id}
              type="button"
              className="profile-card"
              onClick={() => handleProfileClick(profile)}
            >

              <div className="profile-icon">
                {profile.icon}
              </div>

              <div className="profile-content">

                <h3>
                  {profile.title}
                </h3>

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