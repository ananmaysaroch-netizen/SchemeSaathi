import { useEffect, useState } from "react";
import "./HeroSlider.css";

const slides = [
  {
    title: "Empowering Farmers",
    text: "Discover agricultural schemes and financial support made for farmers.",
    image: "/images/farmer.png",
  },
  {
    title: "Supporting Students",
    text: "Find scholarships and education schemes based on your profile.",
    image: "/images/student.png",
  },
  {
    title: "Opportunities for Everyone",
    text: "Explore government benefits designed to support your future.",
    image: "/images/family.png",
  },
];

function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  function goToPrevious() {
    setCurrentSlide((prev) => {
      if (prev === 0) {
        return slides.length - 1;
      }

      return prev - 1;
    });
  }

  function goToNext() {
    setCurrentSlide((prev) => {
      return (prev + 1) % slides.length;
    });
  }

  function goToSlide(index) {
    setCurrentSlide(index);
  }

  const slide = slides[currentSlide];

  return (
    <div className="hero-slider">

      <div
        key={currentSlide}
        className="slider-card"
        style={{
          backgroundImage: `url("${slide.image}")`,
        }}
      >

        {/* Dark overlay */}
        <div className="slider-overlay"></div>

        {/* Slide content */}
        <div
          className="slider-content"
          key={`content-${currentSlide}`}
        >
          <h3>{slide.title}</h3>

          <p>{slide.text}</p>
        </div>

        {/* Slider controls */}
        <div className="slider-controls">

          <button
            type="button"
            className="slider-arrow"
            onClick={goToPrevious}
            aria-label="Previous slide"
          >
            ←
          </button>

          <div className="slider-dots">

            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                className={
                  index === currentSlide
                    ? "slider-dot active"
                    : "slider-dot"
                }
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}

          </div>

          <button
            type="button"
            className="slider-arrow"
            onClick={goToNext}
            aria-label="Next slide"
          >
            →
          </button>

        </div>

      </div>

    </div>
  );
}

export default HeroSlider;