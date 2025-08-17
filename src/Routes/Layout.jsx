import { Outlet, Link } from "react-router-dom"
import SideNav from "../Components/SideNav.jsx"

function Layout(){
  return (
    <div className="app-container">
      <SideNav>
        <nav>
          <ul>
            <li className="home-link" key="home-button">
              <Link style={{ color: "white" }} to="/">
                Home
              </Link>
            </li>
            <li className="news-link" key="news-button">
              <Link style={{ color: "white" }} to="/news">
                Crypto News
              </Link>
            </li>
          </ul>
        </nav>
      </SideNav>
      {/* The main content area is now wrapped in a div with a new class */}
      <div className="main-content">
          <Outlet />
      </div>
    </div>
  )
}

export default Layout
