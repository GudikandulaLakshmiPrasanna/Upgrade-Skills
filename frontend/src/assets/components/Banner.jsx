import React, { useState } from "react";
// correct path one step back assets in this  study.jpg  will be found
import studyImg from "../study6.jpg"; 

const Banner = () => {
  //  To store email values the state
  const [email, setEmail] = useState("");

  // the main functuion when subscribe button hit means
  const handleSubscribe = async (e) => {
    e.preventDefault(); //  do not page refresh

    if (!email) {
      alert("Please enter an email address first brother!");
      return;
    }

    try {
      // data is senede to backend subcribe
      const response = await fetch("http://localhost:5001/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email }),
      });

      const data = await response.json();

      if (response.ok && data.status === "success") {
        // email correct 
        alert("🎉 Subscription Successful! Check your email inbox brother!");
        setEmail(""); // input box clear
      } else {
        // email wrong'Not Existed' 
        alert("❌ Error: Email does not exist or invalid! (Not Existed)");
      }
    } catch (error) {
      console.error("Subscription Error:", error);
      alert("❌ Server Error: Unable to complete subscription!");
    }
  };

  return (
    <div className="w-full px-10">
      <div className="flex flex-col md:flex-row items-start justify-between py-8 gap-8">

        {/* Left Side - Text Section */}
        <div className="w-full md:w-3/5 mt-10 md:mt-6 space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold leading-tight text-shadow-blue-500">
            Hello, Welcome to{" "}
            <span className="text-pink-500">UpgradeSkills</span>
          </h1>
          
          <p className="text-xl text-gray-400 text-left leading-relaxed">
            Education is one of the most powerful tools for personal growth
            and the development of society. It provides individuals with
            knowledge, skills, values, and confidence to make informed
            decisions and solve real-world problems.
          </p>

          {/* Email Box */}
          <div className="w-full mt-4">
            <label className="input validator w-full flex items-center gap-2 bg-transparent border-gray-700">
              <svg className="h-[1em] opacity-50 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7 a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              {/*  here the value is sinked*/}
              <input 
                type="email" 
                placeholder="Email" 
                className="grow text-white" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </label>
          </div>

          {/* Subscribe Button */}
          <div className="pt-2">
            {/*  here onClick function is linked */}
            <button 
              onClick={handleSubscribe}
              className="btn bg-pink-500 hover:bg-pink-600 text-black font-semibold border-none px-6 cursor-pointer"
            >
              Subscribe
            </button>
          </div>

        </div>

        {/* Right Side - Image Section */}
        <div className="w-full md:w-2/5 md-order-1 flex justify-end mt-10 md:mt-6">
          <img
            src={studyImg}
            alt="Study Banner"
            className="w-[450px] max-w-full object-contain"
          />
        </div>

      </div>
    </div>
  );
};

export default Banner;