import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="not-found-container" style={{ textAlign: "center", marginTop: "50px", color: "white" }}> */}
      <h1>404 - Page Not Found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>
      <Link style={{ color: "white", textDecoration: "underline" }} to="/">
        Go back to the home page
      </Link>
    </div>
  );
};

export default NotFound;

