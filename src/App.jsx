// src/App.jsx

import React, { useState, useEffect } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
const API_KEY = import.meta.env.VITE_APP_API_KEY;
import CoinInfo from "./Components/CoinInfo.jsx";
import { Link } from "react-router-dom"; // Don't forget to import Link

// Custom hook for debouncing a value
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set a timer to update the debounced value after the delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup function: this runs if the value changes before the delay
    // It clears the previous timer, so the new timer can start
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // Rerun the effect if value or delay changes

  return debouncedValue;
};

function App() {
  const [list, setList] = useState(null);
  const [filteredResults, setFilteredResults] = useState([]);
  const [searchInput, setSearchInput] = useState("");

  // Use the custom debounce hook
  const debouncedSearchInput = useDebounce(searchInput, 500); // 500ms debounce delay

  useEffect(() => {
    const fetchAllCoinData = async () => {
      const response = await fetch( "https://min-api.cryptocompare.com/data/all/coinlist?api_key=" + API_KEY );
      const json = await response.json();
      setList(json);
    };
    fetchAllCoinData().catch(console.error);
  }, []);

  // Use a separate useEffect to handle search filtering
  // This effect will only run when debouncedSearchInput changes
  useEffect(() => {
    if (list) {
      if (debouncedSearchInput !== "") {
        const filteredData = Object.keys(list.Data).filter((coinSymbol) => {
          const coinData = list.Data[coinSymbol];
          return (
            coinData &&
            (coinData.Symbol.toLowerCase().includes(debouncedSearchInput.toLowerCase()) ||
            coinData.FullName.toLowerCase().includes(debouncedSearchInput.toLowerCase()))
          );
        });
        setFilteredResults(filteredData);
      } else {
        // If search input is empty, show the first 20 filtered coins
        const initialFilteredCoins = Object.entries(list.Data)
          .filter(([_, coinData]) =>
            coinData.IsTrading &&
            coinData.Algorithm !== "N/A" &&
            coinData.ProofType !== "N/A"
          )
          .slice(0, 20)
          .map(([coin, _]) => coin);
        setFilteredResults(initialFilteredCoins);
      }
    }
  }, [debouncedSearchInput, list]);

  return (
    <div className="whole-page">
      <h1>Crypto List</h1>
      <input
        type="text"
        placeholder="Search..."
        onChange={(inputString) => setSearchInput(inputString.target.value)}
      />
      
      {list && (
        <ul className="main-list-ul">
          {filteredResults.length > 0 ? (
            filteredResults.map((coin) => {
              const coinData = list.Data[coin];
              if (
                coinData &&
                coinData.IsTrading &&
                coinData.Algorithm !== "N/A" &&
                coinData.ProofType !== "N/A"
              ) {
                return (
                  <CoinInfo
                    key={coin}
                    image={coinData.ImageUrl}
                    name={coinData.FullName}
                    symbol={coinData.Symbol}
                  />
                );
              }
              return null;
            })
          ) : (
            <p>No coins found matching your search.</p>
          )}
        </ul>
      )}
    </div>
  );
}

export default App;

