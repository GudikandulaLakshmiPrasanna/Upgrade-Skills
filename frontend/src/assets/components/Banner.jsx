import React, { useState } from "react";
// కరెక్ట్ పాత్: ఒక్క అడుగు వెనక్కి వెళ్తే assets లో ఉన్న study.jpg దొరుకుతుంది
import studyImg from "../study6.jpg"; 

const Banner = () => {
  // 🎯 🌟 ఈమెయిల్ వాల్యూని స్టోర్ చేయడానికి స్టేట్ సెటప్ చేశాను అన్నా
  const [email, setEmail] = useState("");

  // 🎯 🌟 సబ్‌స్క్రైబ్ బటన్ నొక్కినప్పుడు రన్ అయ్యే మెయిన్ ఫంక్షన్
  const handleSubscribe = async (e) => {
    e.preventDefault(); // పేజీ రీఫ్రెష్ అవ్వకుండా ఆపుతుంది

    if (!email) {
      alert("Please enter an email address first అన్నా!");
      return;
    }

    try {
      // 🚀 నీ బ్యాకెండ్ సబ్‌స్క్రైబ్ API కి డేటా పంపుతున్నాం అన్నా
      const response = await fetch("http://localhost:5001/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email }),
      });

      const data = await response.json();

      if (response.ok && data.status === "success") {
        // 🎉 ఈమెయిల్ కరెక్ట్ గా ఉండి, మెయిల్ వెళ్తే వచ్చే అలర్ట్
        alert("🎉 Subscription Successful! Check your email inbox అన్నా!");
        setEmail(""); // ఇన్పుట్ బాక్స్ క్లియర్ చేస్తున్నాం
      } else {
        // ❌ ఒకవేళ ఈమెయిల్ లేకపోయినా లేదా బ్యాకెండ్ ఫెయిల్ అయినా వచ్చే 'Not Existed' అలర్ట్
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
              {/* 🎯 🌟 ఇక్కడ వాల్యూ ని సింక్ చేశాను అన్నా */}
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
            {/* 🎯 🌟 ఇక్కడ onClick ఫంక్షన్‌ని లింక్ చేశాను అన్నా */}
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