import { useState } from "react";
import Navbar from "./components/Navbar";
import Register from "./components/Register";
import Login from "./components/Login";
import IDCard from "./components/IDCard";
import API from "./api.js";

function App() {
  const [page, setPage] = useState("register");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogout = async () => {
    try {
      await API.get("/api/auth/logout");
      alert("Logout successful");
      setIsLoggedIn(false);
      setPage("login");
    } catch {
      alert("Error");
    }
  };

  return (
    <div className="min-h-screen bg-yellow-100 text-gray-800">
      
      <Navbar 
        setPage={setPage} 
        handleLogout={handleLogout} 
        isLoggedIn={isLoggedIn}
      />

      {/* Pages */}
      {page === "register" && <Register />}
      {page === "login" && <Login setIsLoggedIn={setIsLoggedIn} setPage={setPage} />}
      {page === "idcard" && isLoggedIn && <IDCard />}
      
    </div>
  );
}

export default App;