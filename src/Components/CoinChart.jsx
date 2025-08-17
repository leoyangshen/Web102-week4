// src/Components/CoinChart.jsx

import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const API_KEY = import.meta.env.VITE_APP_API_KEY;

// CoinChart component receives the symbol as a prop
const CoinChart = ({ symbol }) => {
  const [history, setHistory] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // 1. Create a new AbortController instance
    const controller = new AbortController();
    const signal = controller.signal;

    const getCoinHistory = async () => {
      // Reset state on each new fetch
      setHistory(null);
      setError(null);

      try {
        // Use the signal option to link the fetch request to the controller
        const response = await fetch(
          `https://min-api.cryptocompare.com/data/v2/histoday?fsym=${symbol}&tsym=USD&limit=30&api_key=${API_KEY}`,
          { signal } // Pass the signal here
        );
        const json = await response.json();
        
        // **Critical Fix:** Add a check to ensure the data path exists
        if (json.Data && json.Data.Data && json.Data.Data.length > 0) {
            const historicalData = json.Data.Data;

            // Recharts requires data in a specific format (array of objects)
            const formattedData = historicalData.map(item => ({
              date: new Date(item.time * 1000).toLocaleDateString(),
              price: item.close // Use the closing price for the chart
            }));

            setHistory(formattedData);
        } else {
            // Handle the case where no historical data is returned
            setError("No historical data available for this coin.");
        }
      } catch (error) {
        // If the error is an AbortError, it means the fetch was cancelled.
        // We can safely ignore this error.
        if (error.name === 'AbortError') {
          console.log('Fetch aborted:', symbol);
        } else {
          console.error("Failed to fetch historical data:", error);
          setError("Failed to fetch historical data.");
        }
      }
    };
    
    // Fetch data only if a symbol is provided
    if (symbol) {
      getCoinHistory();
    }
    
    // 2. Return a cleanup function that cancels the request
    // This runs when the component unmounts or symbol changes
    return () => {
      controller.abort();
    };

  }, [symbol]); // The effect depends on the symbol prop

  // Render a loading message, error message, or the chart
  if (error) {
    return <div style={{ color: "white", textAlign: "center", padding: "20px" }}>{error}</div>;
  }
  
  if (!history) {
    return <div style={{ color: "white", textAlign: "center", padding: "20px" }}>Loading chart...</div>;
  }

  return (
    <div style={{ marginTop: "40px", width: "100%", height: 400 }}>
      <h3>Price History (Last 30 days)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={history} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />
          <XAxis dataKey="date" stroke="#aaa" />
          <YAxis stroke="#aaa" />
          <Tooltip />
          <Line type="monotone" dataKey="price" stroke="#007bff" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CoinChart;

