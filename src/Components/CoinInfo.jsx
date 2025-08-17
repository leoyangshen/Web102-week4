// src/Components/CoinInfo.jsx

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const API_KEY = import.meta.env.VITE_APP_API_KEY;

const CoinInfo = ({ image, name, symbol }) => {
  const [price, setPrice] = useState(null);
  useEffect(() => {
    const getCoinPrice = async () => {
      const response = await fetch(`https://min-api.cryptocompare.com/data/price?fsym=${symbol}&tsyms=USD&api_key=` + API_KEY);
      const json = await response.json();
      setPrice(json)
    };
    getCoinPrice().catch(console.error);
  }, [symbol]);

  return (
    <div>
      {price ? (
        <li className="main-list-li" key={symbol}>
          <Link
            style={{ color: "White", textDecoration: "none" }}
            to={`/coinDetails/${symbol}`}
            className="coin-link" // Add a class for specific CSS targeting
          >
            <img
              className="icons"
              src={`https://www.cryptocompare.com${image}`}
              alt={`Small icon for ${name} crypto coin`}
            />
            {/* The name and price are now side-by-side with the image */}
            <span style={{whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
              {name} {price && price.USD ? ` $${price.USD} USD` : null}
            </span>
          </Link>
        </li>
      ) : null}
    </div>
  );
};

export default CoinInfo;

