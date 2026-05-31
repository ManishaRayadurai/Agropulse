import { useState } from "react";
import "./Market.css";

function Market() {

  const marketData = [
    {
      rice: "₹45/kg",
      tomato: "₹30/kg",
      cotton: "₹70/kg"
    },

    {
      rice: "₹48/kg",
      tomato: "₹35/kg",
      cotton: "₹75/kg"
    },

    {
      rice: "₹50/kg",
      tomato: "₹28/kg",
      cotton: "₹72/kg"
    }
  ];

  const [market, setMarket] = useState(marketData[0]);

  const refreshPrices = () => {

    const random =
      Math.floor(Math.random() * marketData.length);

    setMarket(marketData[random]);
  };

  return (
    <div className="market-page">

      <h1>💰 Market Prices</h1>

      <div className="market-container">

        <div className="market-card">
          <h2>🌾 Rice</h2>
          <p>{market.rice}</p>
        </div>

        <div className="market-card">
          <h2>🍅 Tomato</h2>
          <p>{market.tomato}</p>
        </div>

        <div className="market-card">
          <h2>🌱 Cotton</h2>
          <p>{market.cotton}</p>
        </div>

      </div>

      <button
        className="market-btn"
        onClick={refreshPrices}
      >
        Refresh Prices
      </button>

    </div>
  );
}

export default Market;