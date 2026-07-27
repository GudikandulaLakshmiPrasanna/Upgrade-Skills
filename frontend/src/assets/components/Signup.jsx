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
      // 1.backend  API signup is sended
      const response = await axios.post("http://localhost:5001/user/signup", userInfo);
      
      // 2. 🎯 Strict Database Check:
      //  backend data base (MongoDB) successfull seve  response then entered inside
      if (response.data && response.status === 201) {
        
        // browzer localStorage the user data is stored
        localStorage.setItem(
          "Users",
          JSON.stringify({ fullname: data.name, email: data.email })
        );

        //  alert message 
        alert("🎉 Account Created & Login Successful!");
        
        // home page redirect
        navigate("/");
        window.location.reload();
      } else {
        // respoince is not clear  account creation
        alert("⚠️ User data not saved properly in Database. Please Create an account!");
      }

    } catch (error) {
      
      // database problem or email existence
      if (error.response) {
        if (error.response.status === 400) {
          // email existed means
          alert("⚠️ Email is already registered! Please Log In or use another email.");
        } else {
          alert(`⚠️ Error: ${error.response.data.message || "Something went wrong"}`);
        }
      } else {
        // Not runningg backend server (ERR_CONNECTION_REFUSED వస్తే)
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