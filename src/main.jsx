import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';

import App from './App.jsx';
import Layout from './Routes/Layout.jsx';
import NotFound from './Routes/NotFound.jsx';
// import CoinDetail from './Components/CoinDetail.jsx';
import DetailView from './Routes/DetailView.jsx'; // Import the new DetailView wrapper
import CryptoNews from './Components/CryptoNews.jsx'; // Import the CryptoNews component
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<App />} />
{/*       <Route path="coinDetails/:symbol" element={<CoinDetail />} /> */}
	  <Route path="coinDetails/:symbol" element={<DetailView />} /> {/* Updated to use DetailView */}
          <Route path="news" element={<CryptoNews />} /> {/* New route for news */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
