import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      email: data.email,
      password: data.password,
    };

    try {
      const response = await axios.post("http://localhost:5001/user/login", userInfo);
      
      if (response.data && response.status === 200) {
        alert("🎉 Login Successful!");
        localStorage.setItem("Users", JSON.stringify(response.data.user));
        
        // సక్సెస్ అయ్యాక మోడల్‌ను క్లోజ్ చేస్తుంది
        document.getElementById("login_modal").close();
        window.location.reload(); 
      }
    } catch (error) {
      /* 🎯 🌟 ఇక్కడ ఉన్న పాత ఇఫ్-ఎల్స్ కండిషన్స్ అన్నింటినీ తీసేసి, 
         కేవలం "Login Failed" అని మాత్రమే ఇంగ్లీష్ లో వచ్చేలా మార్చాను అన్నా! */
      alert("Login Failed");
    }
  };

  return (
    <div>
      {/* id="login_modal" ఇక్కడే ఉంది, ఇది బటన్ నొక్కితేనే ఓపెన్ అవుతుంది */}
      <dialog id="login_modal" className="modal flex items-center justify-center fixed inset-0 z-50 bg-black/60">
        <div className="modal-box max-w-md w-full bg-white p-8 rounded-2xl relative shadow-2xl border border-gray-100 text-black">
          
          {/* ✕ క్లోజ్ బటన్ */}
          <form method="dialog">
            <button className="absolute right-4 top-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-800 transition-all cursor-pointer">
              ✕
            </button>
          </form>

          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-950 mb-2">Welcome Back</h2>
            <p className="text-sm text-gray-500 mb-8">Login to your account to continue</p>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left">
              
              {/* Email Address */}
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
                  {...register("password", { required: "Password is required" })}
                />
                {errors.password && (
                  <p className="text-xs text-red-500 mt-1 font-medium">⚠️ {errors.password.message}</p>
                )}
              </div>

              {/* Login Button */}
              <div className="pt-2">
                <button type="submit" className="w-full py-3 bg-pink-500 hover:bg-pink-600 active:scale-[0.98] text-white font-bold rounded-xl transition-all shadow-md cursor-pointer">
                  Login
                </button>
              </div>

              <p className="text-sm text-center text-gray-600 pt-2">
                Not registered?{" "}
                <Link to="/signup" className="text-pink-500 font-bold hover:underline cursor-pointer">
                  Create an account
                </Link>
              </p>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
}