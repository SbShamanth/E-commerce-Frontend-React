import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  const [showProfile, setShowProfile] = useState(false);

    const handleLogout = () => {
    localStorage.removeItem("accessToken");

    // window.location.href = "/";
    navigate("/", { replace: true });
  };

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        backgroundColor: "#ffffff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
      }}
    >
      {/* Left Side */}
      <div style={{ display: "flex", alignItems: "center", gap: "30px" }}>
        <h2 style={{ color: "#ff4d4f", margin: 0 }}>ShopKart</h2>

        <nav style={{ display: "flex", gap: "20px" }}>
          <a href="/dashboard" style={linkStyle}>
            Home
          </a>

          <a href="/products" style={linkStyle}>
            Products
          </a>

          <a href="/offers" style={linkStyle}>
            Offers
          </a>

          <a href="/contact" style={linkStyle}>
            Contact
          </a>
        </nav>
      </div>

      {/* Right Side */}
      <div style={{ position: "relative" }}>
        <button
          onClick={() => setShowProfile(!showProfile)}
          style={profileButton}
        >
          S
        </button>

        {showProfile && (
          <div style={profileCard}>
            <h4 style={{ marginBottom: "15px" }}>Shamanth</h4>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => setShowProfile(false)}
                style={cancelButton}
              >
                Cancel
              </button>

              <button style={logoutButton}
              onClick={handleLogout}
              >Logout</button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

const linkStyle = {
  textDecoration: "none",
  color: "#333",
  fontWeight: "500",
};

const profileButton = {
  width: "45px",
  height: "45px",
  borderRadius: "50%",
  border: "none",
  backgroundColor: "#1677ff",
  color: "white",
  fontSize: "18px",
  cursor: "pointer",
  fontWeight: "bold",
};

const profileCard = {
  position: "absolute",
  top: "60px",
  right: 0,
  width: "200px",
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
};

const cancelButton = {
  flex: 1,
  padding: "10px",
  border: "none",
  borderRadius: "8px",
  backgroundColor: "#d9d9d9",
  cursor: "pointer",
};

const logoutButton = {
  flex: 1,
  padding: "10px",
  border: "none",
  borderRadius: "8px",
  backgroundColor: "#ff4d4f",
  color: "white",
  cursor: "pointer",
};

export default Header;