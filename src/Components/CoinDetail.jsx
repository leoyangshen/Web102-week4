// src/Components/CoinDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CoinChart from "./CoinChart";

// Assume API_KEY is correctly loaded from the .env file
const API_KEY = import.meta.env.VITE_APP_API_KEY;

// The component function needs to be properly defined
function CoinDetail() {
    // Get the coin symbol from the URL parameters
    const { symbol } = useParams();

    // Use a single state to hold all the fetched data
    const [fullDetails, setFullDetails] = useState(null);

    // useEffect hook to fetch data when the symbol changes
    useEffect(() => {
        // Only run if a symbol exists
        if (symbol) {
            const getCoinDetail = async () => {
                try {
                    // Fetch detailed price data for the specific coin
                    const detailsResponse = await fetch(
                        `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${symbol}&tsyms=USD&api_key=${API_KEY}`
                    );
                    const detailsJson = await detailsResponse.json();

                    // Fetch general coin information and description
                    const descriptionResponse = await fetch(
                        `https://min-api.cryptocompare.com/data/all/coinlist?api_key=${API_KEY}`
                    );
                    const descripJson = await descriptionResponse.json();
                    
                    // Update the state with both sets of data
                    setFullDetails({
                        numbers: detailsJson.DISPLAY,
                        textData: descripJson.Data,
                    });
                } catch (error) {
                    console.error("Failed to fetch coin details:", error);
                    setFullDetails(null); 
                }
            };
            getCoinDetail();
        }
    }, [symbol]); // Re-run effect only when the symbol changes

    // Conditional rendering: show a loading message if data is not yet available
    if (!fullDetails || !fullDetails.textData || !fullDetails.numbers) {
        return <div className="loading-message">Loading coin details...</div>;
    }

    const coinTextData = fullDetails.textData?.[symbol];
    const coinNumberData = fullDetails.numbers?.[symbol]?.USD;

    if (!coinTextData || !coinNumberData) {
        return <div className="loading-message">No data available for this coin.</div>;
    }

    return (
        <div className="coin-detail-content">
            <h1>{coinTextData?.FullName}</h1>
            
            <img
                className="images"
                src={`https://www.cryptocompare.com${coinNumberData?.IMAGEURL}`}
                alt={`Small icon for ${symbol} crypto coin`}
            />

            <p dangerouslySetInnerHTML={{ __html: coinTextData?.Description }}></p>
            <p>
                This coin was built with the algorithm{" "}
                {coinTextData?.Algorithm}.
            </p>

            <table className="detail-table">
                <tbody>
                    <tr>
                        <th>Launch Date</th>
                        <td>{coinTextData?.AssetLaunchDate}</td>
                    </tr>
                    <tr>
                        <th>Website</th>
                        <td>
                            {coinTextData?.AssetWebsiteUrl ? (
                                <a href={coinTextData.AssetWebsiteUrl} target="_blank" rel="noopener noreferrer">
                                    {coinTextData.AssetWebsiteUrl}
                                </a>
                            ) : ("N/A")}
                        </td>
                    </tr>
                    <tr>
                        <th>Whitepaper</th>
                        <td>
                            {coinTextData?.AssetWhitepaperUrl ? (
                                <a href={`https://www.cryptocompare.com${coinTextData.AssetWhitepaperUrl}`} target="_blank" rel="noopener noreferrer">
                                    Whitepaper
                                </a>
                            ) : ("N/A")}
                        </td>
                    </tr>
                    <tr>
                        <th>Monetary Symbol</th>
                        <td>{coinTextData?.Symbol}</td>
                    </tr>
                    <tr>
                        <th>Market</th>
                        <td>{coinNumberData?.MARKET}</td>
                    </tr>
                    <tr>
                        <th>Last Transaction</th>
                        <td>{coinNumberData?.LASTUPDATE}</td>
                    </tr>
                    <tr>
                        <th>Last Transaction Value</th>
                        <td>{coinNumberData?.PRICE}</td>
                    </tr>
                    <tr>
                        <th>Volume</th>
                        <td>{coinNumberData?.VOLUME24HOUR}</td>
                    </tr>
                    <tr>
                        <th>Today's Open Price</th>
                        <td>{coinNumberData?.OPENDAY}</td>
                    </tr>
                    <tr>
                        <th>Highest Price during the Day</th>
                        <td>{coinNumberData?.HIGHDAY}</td>
                    </tr>
                    <tr>
                        <th>Lowest Price during the Day</th>
                        <td>{coinNumberData?.LOWDAY}</td>
                    </tr>
                    <tr>
                        <th>Change from Previous Day</th>
                        <td>{coinNumberData?.CHANGEDAY}</td>
                    </tr>
                    <tr>
                        <th>Market Cap</th>
                        <td>{coinNumberData?.MKTCAP}</td>
                    </tr>
                </tbody>
            </table>
	        <CoinChart symbol={symbol} market={fullDetails.numbers[symbol].USD.MARKET} />
        </div>
    );
}

export default CoinDetail;

