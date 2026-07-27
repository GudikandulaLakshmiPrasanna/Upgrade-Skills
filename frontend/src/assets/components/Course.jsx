import React, { useState, useEffect } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SlickSlider from "react-slick";
import { useNavigate } from "react-router-dom";
import UPIGateway from "./UPIGateway"; // 👈 కొత్త సెపరేట్ ఫైల్‌ని ఇంపోర్ట్ చేసాం అన్నా

const Slider = SlickSlider.default || SlickSlider;

export default function Course({ isSlider = true }) {
  const [filterData, setFilterData] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isGatewayOpen, setIsGatewayOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5001/api/books")
      .then((res) => res.json())
      .then((list) => {
        if (isSlider) {
          setFilterData(list.filter((data) => Number(data.price) === 0));
        } else {
          setFilterData(list.filter((data) => Number(data.price) > 0));
        }
      })
      .catch((err) => console.error("Error fetching courses:", err));
  }, [isSlider]);

  // "Buy Now" నొక్కినప్పుడు రన్ అయ్యే ఫ్రెష్ ఫంక్షన్ అన్నా
  const handleBuyNowClick = (course) => {
    const isPaid = Number(course.price) > 0;
    const courseSlug = course.name ? course.name.toLowerCase().trim() : "javascript";

    if (isPaid) {
      setSelectedCourse(course);
      setIsGatewayOpen(true); // 🚀 ఎర్రర్స్ లేకుండా కొత్త పాప్-అప్ గేట్‌వేని ఓపెన్ చేస్తుంది
    } else {
      navigate(`/course/${courseSlug}`);
    }
  };

  const handlePaymentSuccess = (courseName) => {
    const courseSlug = courseName.toLowerCase().trim();
    navigate(`/course/${courseSlug}`);
    navigate(`/course-dashboard/${course._id}`);
  };

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,         
    autoplaySpeed: 2000, 
    cssEase: "linear",   
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } }
    ]
  };

  const renderCard = (course) => {
    const isPaid = Number(course.price) > 0;
    
    return (
      <div key={course._id || course.id} className="p-2">
        <div 
          onClick={() => handleBuyNowClick(course)}
          className="card cursor-pointer bg-[#1d232a] dark:bg-white text-white dark:text-gray-800 w-full shadow-md rounded-2xl overflow-hidden border border-gray-700 dark:border-gray-200 transition-all duration-300 hover:scale-105"
        >
          <figure>
            <img src={course.image} alt={course.name} className="w-full h-48 object-cover bg-gray-900" />
          </figure>
          
          <div className="card-body p-5 text-left">
            <h2 className="card-title text-white dark:text-[#1E3A8A] text-xl font-bold flex justify-between items-center">
              {course.name}
              <div className={`badge border-none font-bold text-xs px-2 py-1 text-white ${isPaid ? 'bg-amber-500' : 'bg-green-600'}`}>
                {isPaid ? "BUY" : "FREE"}
              </div>
            </h2>
            
            <p className="text-gray-300 dark:text-gray-600 text-sm mt-2 line-clamp-2 min-h-[40px]">
              {course.title}
            </p>
            
            <div className="card-actions justify-between items-center mt-4 w-full">
              <div className="badge badge-outline border-gray-600 dark:border-gray-300 text-white dark:text-gray-800 text-sm font-semibold px-2.5 py-1">
                {isPaid ? `₹${course.price}` : "₹ 0"}
              </div>
              <div className={`badge badge-outline text-xs font-semibold px-3 py-1.5 rounded-lg ${isPaid ? 'border-amber-500 text-amber-500 bg-amber-500/10' : 'border-gray-500'}`}>
                Enroll
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`w-full px-10 text-left ${isSlider ? 'mt-16' : 'mt-28'}`}>
      <h1 className="text-3xl font-bold text-pink-500 tracking-wide mb-6">
        {isSlider ? "Free Offered Courses" : "Premium Paid Courses"}
      </h1>
      <div className="slider-container w-full mt-4 relative custom-theme-slider">
        {filterData.length > 0 ? (
          isSlider ? (
            <Slider {...settings}>{filterData.map((course) => renderCard(course))}</Slider>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filterData.map((course) => renderCard(course))}
            </div>
          )
        ) : (
          <div className="flex justify-start items-center gap-2 w-full py-4">
            <span className="loading loading-spinner loading-md text-pink-500"></span>
            <span className="text-gray-400">Loading Courses...</span>
            
          </div>
        )}
      </div>

      {/* 🎯 కొత్త సెపరేట్ UPI గేట్‌వే పాప్-అప్ ఇక్కడ లోడ్ అవుతుంది అన్నా */}
      <UPIGateway 
        isOpen={isGatewayOpen}
        onClose={() => setIsGatewayOpen(false)}
        course={selectedCourse}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
}