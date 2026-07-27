import React, { useState } from "react";
import axios from "axios";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await axios.post("http://localhost:5001/contact", formData);
      if (response.data.status === "success") {
        setStatus({ type: "success", message: "🎉 Message Sent Successfully! Check your Gmail!" });
        setFormData({ name: "", email: "", message: "" });
      }
    } catch (error) {
      console.error("❌ Contact Form Error:", error);
      setStatus({
        type: "error",
        message: error.response?.data?.message || "Something went wrong. Please try again!",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    // 🎯 గమనించు అన్నా: bg-base-200 మరియు text-base-content వాడాను. 
    // దీనివల్ల నీ వెబ్‌సైట్ లైట్ మోడ్‌లో ఉంటే వైట్/గ్రే గా, డార్క్ మోడ్‌లోకి మారితే ఆటోమేటిక్‌గా బ్లాక్/నైట్ కలర్‌లోకి మారిపోతుంది!
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4 py-12 transition-colors duration-300">
      <div className="max-w-md w-full bg-base-100 text-base-content rounded-xl shadow-2xl p-8 space-y-6 border border-base-300">
        
        {/* 🏷️ హెడ్డింగ్ సెక్షన్ */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold">Contact Us ✉️</h2>
          <p className="mt-2 text-sm opacity-80">
            Have questions about <span className="text-pink-500 font-bold">UpgradeSkills</span>? Drop us a message!
          </p>
        </div>

        {/* 🔔 అలర్ట్ మెసేజ్ */}
        {status.message && (
          <div
            className={`p-4 rounded-lg text-sm text-center font-semibold ${
              status.type === "success" ? "bg-success text-success-content" : "bg-error text-error-content"
            }`}
          >
            {status.message}
          </div>
        )}

        {/* 📝 ఫామ్ సెక్షన్ */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* పేరు */}
          <div>
            <label className="block text-sm font-medium opacity-90">Full Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="input input-bordered w-full mt-1 bg-base-100 text-base-content focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
            />
          </div>

          {/* ఈమెయిల్ */}
          <div>
            <label className="block text-sm font-medium opacity-90">Email Address</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="input input-bordered w-full mt-1 bg-base-100 text-base-content focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
            />
          </div>

          {/* మెసేజ్ */}
          <div>
            <label className="block text-sm font-medium opacity-90">Message</label>
            <textarea
              name="message"
              rows="4"
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Type your query here..."
              className="textarea textarea-bordered w-full mt-1 bg-base-100 text-base-content focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
            ></textarea>
          </div>

          {/* 🔘 సన్సింగ్ బటన్ */}
          <button
            type="submit"
            disabled={loading}
            className="w-full btn bg-pink-500 hover:bg-pink-600 border-none text-white font-bold transition duration-200 disabled:opacity-50"
          >
            {loading ? (
              <span className="loading loading-spinner">Sending...</span>
            ) : (
              "Send Message 🚀"
            )}
          </button>
        </form>

      </div>
    </div>
  );
};

export default Contact;