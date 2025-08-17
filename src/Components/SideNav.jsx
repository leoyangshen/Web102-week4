// src/Components/SideNav.jsx
// CryptoNews is no longer imported or rendered here
function SideNav ({ children }) {
  return (
    <div className="sidenav">
      {/* You can add a header here if you want */}
      <h1>My Crypto App</h1>
      {children}
    </div>
  )
}

export default SideNav

