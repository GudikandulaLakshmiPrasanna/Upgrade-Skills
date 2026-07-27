import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Login from "./Login";

const Navbar = () => {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
  );

  // 🎯 1. లోకల్ స్టోరేజ్ నుండి లాగిన్ అయిన యూజర్ ఉన్నాడో లేదో స్టేట్‌లో పెట్టుకుంటున్నాం
  const [authUser, setAuthUser] = useState(localStorage.getItem("Users"));

  useEffect(() => {
    const element = document.documentElement;
    element.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleToggle = (e) => {
    if (e.target.checked) {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };

  // మోడల్ ని ఓపెన్ చేయడానికి సేఫ్ ఫంక్షన్
  const openLoginModal = () => {
    const modal = document.getElementById("login_modal");
    if (modal) {
      modal.showModal();
    } else {
      console.error("Login modal element దొరకలేదు!");
    }
  };

  // 🎯 2. లాగౌట్ క్లిక్ చేసినప్పుడు లోకల్ స్టోరేజ్ క్లియర్ చేసి పేజీ రీఫ్రెష్ చేసే ఫంక్షన్
  const handleLogout = () => {
    localStorage.removeItem("Users"); // యూజర్ డేటాని డిలీట్ చేస్తున్నాం
    alert("👋 Logged out successfully!");
    window.location.reload(); // పేజీ రీఫ్రెష్ అవ్వగానే మళ్ళీ Login బటన్ వచ్చేస్తుంది
  };

  return (
    <div className="navbar bg-base-200 px-10 shadow-md relative z-50">
      {/* Left Side */}
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block h-6 w-6 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow text-base-content">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/course">Course</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </div>
        <Link to="/" className="text-3xl font-bold cursor-pointer text-base-content">Store</Link>
      </div>

      {/* Desktop Menu */}
      <div className="navbar-end hidden lg:flex gap-3">
        <ul className="menu menu-horizontal text-lg font-medium text-base-content">
          <li><Link to="/" className="px-4">Home</Link></li>
          <li><Link to="/course" className="px-4">Course</Link></li>
          <li><Link to="/contact" className="px-4">Contact</Link></li>
          <li><Link to="/about" className="px-4">About</Link></li>
        </ul>

        {/* Theme Controller */}
        <div className="text-base-content">
          <label className="flex cursor-pointer gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" /></svg>
            <input type="checkbox" className="toggle theme-controller" onChange={handleToggle} checked={theme === "dark"} />
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
          </label>
        </div>

        {/* 🎯 3. కండిషన్: authUser ఉంటే Logout బటన్ వస్తుంది, లేకపోతే Login బటన్ వస్తుంది */}
        {authUser ? (
          <button 
            onClick={handleLogout} 
            className="btn btn-error text-white cursor-pointer hover:bg-red-700 transition-all duration-300"
          >
            Logout
          </button>
        ) : (
          <button 
            onClick={openLoginModal} 
            className="btn btn-neutral cursor-pointer hover:bg-gray-800 transition-all duration-300"
          >
            Login
          </button>
        )}

        {/* లాగిన్ మోడల్ కాంపోనెంట్ */}
        <Login />

      </div>
    </div>
  );
};

export default Navbar;