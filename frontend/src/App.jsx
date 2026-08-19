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

// 🎯 PDFs & Dashboard components
import CourseVideo from "./assets/components/CourseVideo";
import CourseDashboard from "./assets/components/CourseDashboard"; // 👈 New Component Imported

// 🏠 1. Home page layout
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

// 📚 2. Course page layout
const CoursePageLayout = () => {
  return (
    <>
      <Navbar />
      <Course isSlider={false} />
      <Footer />
    </>
  );
};

// ✉️ 3. Contact page layout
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

// 🎥 5. Video layout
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

// 📄 6. PDF Material & Dashboard layout
const CourseDashboardLayout = () => {
  return (
    <>
      <Navbar />
      <div className="pt-16">
        <CourseDashboard />
      </div>
      <Footer />
    </>
  );
};

// Main app component
export default function App() {
  return (
    <Router>
      <div className="block w-full min-h-screen bg-base-100 text-base-content">
        <Routes>
          {/* Home route */}
          <Route path="/" element={<MainLayout />} />
          
          {/* Course route */}
          <Route path="/course" element={<CoursePageLayout />} />
          
          {/* Signup route */}
          <Route path="/signup" element={<Signup />} />

          {/* Contact route */}
          <Route path="/contact" element={<ContactPageLayout />} />

          {/* About route */}
          <Route path="/about" element={<AboutPageLayout />} />

          {/* Video route */}
          <Route path="/course-video/:id" element={<CourseVideoLayout />} />
          <Route path="/course/:courseName" element={<CourseVideoLayout />} />

          {/* 🎯 📄 PDF Viewers and Modules Dashboard Route */}
          <Route path="/course-dashboard/:id" element={<CourseDashboardLayout />} />
        </Routes>
      </div>
    </Router>
  );
}