import React from 'react';
import { useNavigate } from 'react-router-dom'; // for link navigation this is addd

const Card = ({ item }) => {
  const navigate = useNavigate(); //  created a navigation function

  // 0 or less FREE showed
  const isFree = Number(item?.price) === 0;

  // \
  const handleEnrollClick = () => {
    // you Login.jsx saved "Users"  here it is checked
    const isUserLoggedIn = localStorage.getItem("Users");

    if (!isUserLoggedIn) {
      alert("if you wnat to see the coursee documents you should login in !");
      
      // if not login... in Login.jsx  the pop -up will be shown 
      const modal = document.getElementById("login_modal");
      if (modal) {
        modal.showModal();
      }
    } else {
      // user login meands it will direct to our page
      navigate(`/course-video/${item._id}`);
    }
  };

  return (
    <div className="my-4 p-3">
      {/* orginal boards and shawdows */}
      <div className="card bg-base-100 w-92 shadow-xl hover:scale-105 transition-all duration-200 border text-white dark:bg-slate-900 dark:border-slate-800">
        
        {/* course image */}
        <figure className="px-6 pt-6">
          <img
            src={item?.image} 
            alt={item?.name}
            className="rounded-xl h-48 w-full object-cover" 
          />
        </figure>

        <div className="card-body">
          {/* course name and badge */}
          <h2 className="card-title flex justify-between items-center text-xl font-bold">
            {item?.name}
            <div className={`badge border-none text-white text-xs px-2 py-1 rounded font-bold ${isFree ? 'bg-green-600' : 'bg-orange-500'}`}>
              {isFree ? "FREE" : "BUY"}
            </div>
          </h2>
          
          {/* course description*/}
          <p className="text-sm text-gray-400 mt-2 h-12 overflow-hidden">
            {item?.title || "Learn this course to improve your skills."}
          </p>
          
          {/* 🎯  price and Buy Now  button secton */}
          <div className="card-actions flex justify-between items-center mt-4">
            
            {/* price 0 is Free  will come, or the price kept in mongodnb will be shown */}
            <div className="border border-gray-600 px-3 py-1 rounded text-sm font-semibold">
              {isFree ? "Free" : `₹${item?.price}`}
            </div>
            
            {/* for the button onClick connect  student click means login check will be done */}
            <button 
              onClick={handleEnrollClick}
              className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-4 py-1.5 rounded-lg font-medium text-sm transition-all cursor-pointer"
            >
              {isFree ? "Enroll Free" : "Buy Now"}
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;