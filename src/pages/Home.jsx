import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/crop");
  };

  return (
    <>
      {/* Hero Section */}

      <section className="hero">
        <div className="hero-content">
          <h1>🌱 AgroPulse</h1>

          <h2>
            Smart Farming Assistant for Modern Agriculture
          </h2>

          <p>
            Helping farmers with crop recommendations,
            weather updates, market prices and smart
            farming guidance.
          </p>

          <button onClick={handleStart}>
            Get Started
          </button>
        </div>
      </section>

      {/* Features */}

      <section className="features">

        <h1>Our Services</h1>

        <div className="feature-container">

          {/* Crop Advisor */}

          <div className="card">

            <img
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800"
              alt="Crop Advisor"
            />

            <h2>🌾 Crop Advisor</h2>

            <p>
              Find suitable crops based on
              soil type and season.
            </p>

          </div>

          {/* Weather */}

          <div className="card">

            <img
              src="https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800"
              alt="Weather Dashboard"
            />

            <h2>🌦 Weather Dashboard</h2>

            <p>
              Check weather conditions for
              farming activities.
            </p>

          </div>

          {/* Market */}

          <div className="card">

            <img
              src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800"
              alt="Market Prices"
            />

            <h2>💰 Market Prices</h2>

            <p>
              View current agricultural
              market prices.
            </p>

          </div>

        </div>
      </section>

      {/* Statistics */}

      <section className="stats">

        <div>
          <h1>1000+</h1>
          <p>Farmers Helped</p>
        </div>

        <div>
          <h1>500+</h1>
          <p>Crop Suggestions</p>
        </div>

        <div>
          <h1>50+</h1>
          <p>Farming Guides</p>
        </div>

        <div>
          <h1>24/7</h1>
          <p>Support</p>
        </div>

      </section>

      {/* About Section */}

      <section className="about">

        <h1>About AgroPulse</h1>

        <p>
          AgroPulse is a smart farming platform
          designed to help farmers make informed
          decisions by providing crop suggestions,
          weather information and market insights.
        </p>

      </section>
    </>
  );
}

export default Home;