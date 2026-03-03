import React from "react";

interface HomeProps {
  username: string;
  onLogout: () => void;
}

const Home: React.FC<HomeProps> = ({ username, onLogout }) => {
  const handleLogout = () => {
    localStorage.removeItem("token"); 
    onLogout(); 
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Welcome, {username}!</h2>
      <button
        onClick={handleLogout}
        style={{
          backgroundColor: "#e53e3e",
          color: "#fff",
          border: "none",
          padding: "10px 20px",
          borderRadius: "5px",
          cursor: "pointer",
          marginTop: "20px"
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default Home;
