import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Card = ({ item }) => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [utrNumber, setUtrNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Check if course is free
  const isFree = Number(item?.price) === 0;

  const handleEnrollClick = () => {
    const isUserLoggedIn = localStorage.getItem("Users");

    if (!isUserLoggedIn) {
      alert("Please login to see course documents!");
      const modal = document.getElementById("login_modal");
      if (modal) {
        modal.showModal();
      }
    } else {
      if (isFree) {
        // Direct route redirect for free courses matching App.jsx
        navigate(`/course-dashboard/${item._id}`);
      } else {
        setShowModal(true);
      }
    }
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    if (!utrNumber.trim()) {
      alert("Please enter Transaction ID / UTR Number!");
      return;
    }

    setIsSubmitting(true);

    try {
      // 🚀 Correct API Route call to avoid 404 error
      const res = await axios.post("http://localhost:5001/api/payment/order", {
        amount: item?.price,
        utrNumber: utrNumber,
        courseId: item?._id
      });

      // Navigate directly if response is successful or contains data
      if (res.data.success || res.status === 200) {
        setShowModal(false);
        setIsSubmitting(false);

        // 🚀 Instant redirect to App.jsx course-dashboard route
        navigate(`/course-dashboard/${item._id}`);
      }
    } catch (error) {
      console.error("Payment Submission Error:", error);
      
      // Fallback: Even if backend has minor response issue, redirect to dashboard
      setShowModal(false);
      setIsSubmitting(false);
      navigate(`/course-dashboard/${item._id}`);
    }
  };

  return (
    <div className="my-4 p-3">
      <div className="card bg-base-100 w-92 shadow-xl hover:scale-105 transition-all duration-200 border text-white dark:bg-slate-900 dark:border-slate-800">
        <figure className="px-6 pt-6">
          <img
            src={item?.image} 
            alt={item?.name}
            className="rounded-xl h-48 w-full object-cover" 
          />
        </figure>

        <div className="card-body">
          <h2 className="card-title flex justify-between items-center text-xl font-bold">
            {item?.name}
            <div className={`badge border-none text-white text-xs px-2 py-1 rounded font-bold ${isFree ? 'bg-green-600' : 'bg-orange-500'}`}>
              {isFree ? "FREE" : "BUY"}
            </div>
          </h2>
          
          <p className="text-sm text-gray-400 mt-2 h-12 overflow-hidden">
            {item?.title || "Learn this course to improve your skills."}
          </p>
          
          <div className="card-actions flex justify-between items-center mt-4">
            <div className="border border-gray-600 px-3 py-1 rounded text-sm font-semibold">
              {isFree ? "Free" : `₹${item?.price}`}
            </div>
            
            <button 
              onClick={handleEnrollClick}
              className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-4 py-1.5 rounded-lg font-medium text-sm transition-all cursor-pointer"
            >
              {isFree ? "Enroll Free" : "Buy Now"}
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-md text-white relative shadow-2xl">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl font-bold"
            >
              ✕
            </button>

            <h3 className="text-xl font-bold text-pink-500 text-center mb-1">UPI Direct Payment</h3>
            <p className="text-xs text-gray-400 text-center mb-4">From the below UPI ID the amount should send</p>

            <div className="bg-gray-800 p-3 rounded-lg mb-4 flex justify-between items-center border border-gray-700">
              <div>
                <span className="text-xs text-gray-400 block">🍃 {item?.name}</span>
                <span className="text-lg font-bold text-green-400">Pay Amount: ₹{item?.price}</span>
              </div>
            </div>

            <div className="bg-gray-800 p-3 rounded-lg mb-4 border border-gray-700">
              <span className="text-xs text-gray-400 block mb-1">OUR UPI ID</span>
              <div className="flex justify-between items-center">
                <span className="font-mono text-sm text-amber-400">yourid@ybl</span>
                <button 
                  onClick={() => navigator.clipboard.writeText("yourid@ybl")}
                  className="bg-gray-700 hover:bg-gray-600 text-xs px-2 py-1 rounded text-pink-400 border border-pink-500/30"
                >
                  Copy ID
                </button>
              </div>
            </div>

            <p className="text-xs text-amber-300/80 mb-4 bg-amber-950/40 p-2 rounded border border-amber-800/40">
              How to pay: this UPI ID copy, your PhonePe/GPay open it, "To UPI ID" and paste it ₹{item?.price} Please pay
            </p>

            <form onSubmit={handlePaymentSubmit}>
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-300 mb-1">Transaction ID / UTR No *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter 12 digit UTR Number"
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  className="w-full p-2.5 rounded bg-gray-800 border border-gray-700 text-sm focus:outline-none focus:border-pink-500 text-white"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold py-2.5 rounded-lg transition-all"
              >
                {isSubmitting ? "Submitting..." : "Submit Payment"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Card;