import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";

export default function Signup() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      fullname: data.name,
      email: data.email,
      password: data.password,
    };

    try {
      // 1. బ్యాకెండ్ API కి సైన్అప్ డేటా పంపుతున్నాం
      const response = await axios.post("http://localhost:5001/user/signup", userInfo);
      
      // 2. 🎯 Strict Database Check:
      // బ్యాకెండ్ డేటాబేస్ (MongoDB) లో సక్సెస్‌ఫుల్‌గా సేవ్ అయ్యి response వస్తేనే లోపలికి వెళ్తుంది
      if (response.data && response.status === 201) {
        
        // బ్రౌజర్ localStorage లో యూజర్ డేటా సేవ్ చేస్తున్నాం
        localStorage.setItem(
          "Users",
          JSON.stringify({ fullname: data.name, email: data.email })
        );

        // 🇬🇧 నువ్వు అడిగినట్లు అలర్ట్ మెసేజ్ పూర్తిగా ఇంగ్లీష్ లోకి మార్చాం అన్నయ్యా
        alert("🎉 Account Created & Login Successful!");
        
        // హోమ్ పేజీకి రీడైరెక్ట్ చేస్తున్నాం
        navigate("/");
        window.location.reload();
      } else {
        // ఒకవేళ రెస్పాన్స్ సరిగ్గా రాకపోతే అకౌంట్ క్రియేట్ చేయమని చెప్తుంది
        alert("⚠️ User data not saved properly in Database. Please Create an account!");
      }

    } catch (error) {
      // 3. 🎯 నువ్వు అడిగిన మోస్ట్ ఇంపార్టెంట్ పాప్-అప్ లాజిక్:
      // ఒకవేళ ఈమెయిల్ ఆల్రెడీ ఉంటే లేదా డేటాబేస్ లో ప్రాబ్లం వస్తే వచ్చే ఎర్రర్స్
      if (error.response) {
        if (error.response.status === 400) {
          // ఈమెయిల్ ఆల్రెడీ ఉంటే ఇంగ్లీష్ లో మెసేజ్ చూపిస్తుంది
          alert("⚠️ Email is already registered! Please Log In or use another email.");
        } else {
          alert(`⚠️ Error: ${error.response.data.message || "Something went wrong"}`);
        }
      } else {
        // ఒకవేళ అసలు బ్యాకెండ్ సర్వరే రన్ అవ్వకపోతే (ERR_CONNECTION_REFUSED వస్తే)
        alert("⚠️ Server is offline! Please Create an account after starting the server.");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100 relative">
        
        {/* Back to Home Cross Button */}
        <Link 
          to="/" 
          className="absolute right-4 top-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-800 transition-all"
        >
          ✕
        </Link>

        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-950 mb-2">Create Account</h2>
          <p className="text-sm text-gray-500 mb-8">Join us today! It only takes a minute</p>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left">
            {/* Full Name */}
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className={`w-full px-4 py-2.5 rounded-xl border bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all ${
                  errors.name ? "border-red-500 focus:ring-red-500" : "border-gray-300"
                }`}
                {...register("name", { required: "Full Name is required" })}
              />
              {errors.name && (
                <p className="text-xs text-red-500 mt-1 font-medium">⚠️ {errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1">Email Address</label>
              <input
                type="email"
                placeholder="name@example.com"
                className={`w-full px-4 py-2.5 rounded-xl border bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all ${
                  errors.email ? "border-red-500 focus:ring-red-500" : "border-gray-300"
                }`}
                {...register("email", { required: "Email address is required" })}
              />
              {errors.email && (
                <p className="text-xs text-red-500 mt-1 font-medium">⚠️ {errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className={`w-full px-4 py-2.5 rounded-xl border bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all ${
                  errors.password ? "border-red-500 focus:ring-red-500" : "border-gray-300"
                }`}
                {...register("password", { 
                  required: "Password is required",
                  minLength: { value: 6, message: "Password must be at least 6 characters" }
                })}
              />
              {errors.password && (
                <p className="text-xs text-red-500 mt-1 font-medium">⚠️ {errors.password.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button type="submit" className="w-full py-3 bg-pink-500 hover:bg-pink-600 active:scale-[0.98] text-white font-bold rounded-xl transition-all shadow-md shadow-pink-200">
                Sign Up
              </button>
            </div>

            <p className="text-sm text-center text-gray-600 pt-2">
              Already have an account?{" "}
              <Link to="/" className="text-pink-500 font-bold hover:underline">
                Log In
              </Link>
            </p>
          </form>
        </div>

      </div>
    </div>
  );
}