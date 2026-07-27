import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./assets/components/Navbar";
import Banner from "./assets/components/Banner";
import Footer from "./assets/components/Footer";
import Course from "./assets/components/Course";
import Signup from "./assets/components/Signup"; 
import Contact from "./assets/components/Contact"; 
import About from "./assets/components/About"; 
import VideoPage from "./assets/components/VideoPage"; 

// 🎯 పిడిఎఫ్ వ్యూయర్ & మోడ్యూల్స్ కాంపోనెంట్
import CourseVideo from "./assets/components/CourseVideo";

// 🏠 1. హోమ్ పేజీ లేఅవుట్
const MainLayout = () => {
  return (
    <>
      <Navbar />
      <Banner />
      <Course isSlider={true} />
      <Footer />
    </>
  );
};

// 📚 2. కోర్స్ పేజీ లేఅవుట్
const CoursePageLayout = () => {
  return (
    <>
      <Navbar />
      <Course isSlider={false} />
      <Footer />
    </>
  );
};

// ✉️ 3. కాంటాక్ట్ పేజీ లేఅవుట్
const ContactPageLayout = () => {
  return (
    <>
      <Navbar />
      <div className="pt-16">
        <Contact />
      </div>
      <Footer />
    </>
  );
};

// 📝 4. అబౌట్ పేజీ లేఅవుట్
const AboutPageLayout = () => {
  return (
    <>
      <Navbar />
      <div className="pt-16">
        <About />
      </div>
      <Footer />
    </>
  );
};

// 📺 5. పిడిఎఫ్ & మోడ్యూల్స్ పేజీ లేఅవుట్ (Navbar, Footer లతో సహా!)
const CourseVideoLayout = () => {
  return (
    <>
      <Navbar />
      <div className="pt-16">
        <CourseVideo />
      </div>
      <Footer />
    </>
  );
};

// 🚀 మెయిన్ యాప్ కాంపోనెంట్
export default function App() {
  return (
    <Router>
      <div className="block w-full min-h-screen bg-base-100 text-base-content">
        <Routes>
          {/* హోమ్ రూట్ */}
          <Route path="/" element={<MainLayout />} />
          
          {/* కోర్స్ రూట్ */}
          <Route path="/course" element={<CoursePageLayout />} />
          
          {/* సైన్అప్ రూట్ */}
          <Route path="/signup" element={<Signup />} />

          {/* కాంటాక్ట్ రూట్ */}
          <Route path="/contact" element={<ContactPageLayout />} />

          {/* అబౌట్ రూట్ */}
          <Route path="/about" element={<AboutPageLayout />} />

          {/* 🎯 మన పిడిఎఫ్ & మోడ్యూల్స్ ఓపెన్ అయ్యే మెయిన్ రూట్స్ అన్నా! */}
          <Route path="/course-video/:id" element={<CourseVideoLayout />} />
          <Route path="/course/:courseName" element={<CourseVideoLayout />} />
        </Routes>
      </div>
    </Router>
  );
}