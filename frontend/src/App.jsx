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

// 🎯 pdfs viewrs and modules components
import CourseVideo from "./assets/components/CourseVideo";

// 🏠 1. home page layout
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

// course apge layout
const CoursePageLayout = () => {
  return (
    <>
      <Navbar />
      <Course isSlider={false} />
      <Footer />
    </>
  );
};

// ✉️ 3. contact page layout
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

// 📝 4. About page layout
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

// pdfs and modules page layout (Navbar, Footer with this)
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

// main app componenet
export default function App() {
  return (
    <Router>
      <div className="block w-full min-h-screen bg-base-100 text-base-content">
        <Routes>
          {/* home route */}
          <Route path="/" element={<MainLayout />} />
          
          {/* course route */}
          <Route path="/course" element={<CoursePageLayout />} />
          
          {/* signup route */}
          <Route path="/signup" element={<Signup />} />

          {/* contact route */}
          <Route path="/contact" element={<ContactPageLayout />} />

          {/* About route*/}
          <Route path="/about" element={<AboutPageLayout />} />

          {/* 🎯 The pdfs and moduloes open place */}
          <Route path="/course-video/:id" element={<CourseVideoLayout />} />
          <Route path="/course/:courseName" element={<CourseVideoLayout />} />
        </Routes>
      </div>
    </Router>
  );
}