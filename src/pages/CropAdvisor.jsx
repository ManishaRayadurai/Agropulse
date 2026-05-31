import { useState } from "react";
import "./CropAdvisor.css";

function CropAdvisor() {

  const [soil, setSoil] = useState("");
  const [season, setSeason] = useState("");
  const [result, setResult] = useState("");

  const getRecommendation = () => {

    if (!soil || !season) {
      setResult("⚠ Please select Soil Type and Season");
      return;
    }

    if (soil === "Black" && season === "Kharif") {
      setResult(
        "🌱 Cotton, Soybean, Groundnut\n💧 Water Need: Medium\n📈 Profitability: High"
      );
    }

    else if (soil === "Black" && season === "Rabi") {
      setResult(
        "🌱 Wheat, Mustard\n💧 Water Need: Medium\n📈 Profitability: Medium"
      );
    }

    else if (soil === "Black" && season === "Zaid") {
      setResult(
        "🌱 Watermelon, Cucumber\n💧 Water Need: High\n📈 Profitability: High"
      );
    }

    else if (soil === "Red" && season === "Kharif") {
      setResult(
        "🌱 Millets, Groundnut\n💧 Water Need: Low\n📈 Profitability: Medium"
      );
    }

    else if (soil === "Red" && season === "Rabi") {
      setResult(
        "🌱 Gram, Mustard\n💧 Water Need: Medium\n📈 Profitability: Medium"
      );
    }

    else if (soil === "Red" && season === "Zaid") {
      setResult(
        "🌱 Watermelon, Muskmelon\n💧 Water Need: High\n📈 Profitability: High"
      );
    }

    else if (soil === "Alluvial" && season === "Kharif") {
      setResult(
        "🌱 Rice, Sugarcane\n💧 Water Need: High\n📈 Profitability: High"
      );
    }

    else if (soil === "Alluvial" && season === "Rabi") {
      setResult(
        "🌱 Wheat, Potato\n💧 Water Need: Medium\n📈 Profitability: High"
      );
    }

    else if (soil === "Alluvial" && season === "Zaid") {
      setResult(
        "🌱 Vegetables, Watermelon\n💧 Water Need: High\n📈 Profitability: High"
      );
    }

    else if (soil === "Clay" && season === "Kharif") {
      setResult(
        "🌱 Paddy (Rice)\n💧 Water Need: High\n📈 Profitability: High"
      );
    }

    else if (soil === "Clay" && season === "Rabi") {
      setResult(
        "🌱 Wheat, Barley\n💧 Water Need: Medium\n📈 Profitability: Medium"
      );
    }

    else if (soil === "Clay" && season === "Zaid") {
      setResult(
        "🌱 Vegetables\n💧 Water Need: Medium\n📈 Profitability: Medium"
      );
    }
  };

  return (
    <div className="crop-container">

      <div className="crop-card">

        <h1>🌾 Crop Advisor</h1>

        <label>Soil Type</label>

        <select
          value={soil}
          onChange={(e) => setSoil(e.target.value)}
        >
          <option value="">Select Soil Type</option>
          <option>Black</option>
          <option>Red</option>
          <option>Alluvial</option>
          <option>Clay</option>
        </select>

        <label>Season</label>

        <select
          value={season}
          onChange={(e) => setSeason(e.target.value)}
        >
          <option value="">Select Season</option>
          <option>Kharif</option>
          <option>Rabi</option>
          <option>Zaid</option>
        </select>

        <button onClick={getRecommendation}>
          Get Recommendation
        </button>

        {result && (
          <div className="result-box">
            <h2>Recommended Crop</h2>

            <pre>{result}</pre>
          </div>
        )}

      </div>

    </div>
  );
}

export default CropAdvisor;