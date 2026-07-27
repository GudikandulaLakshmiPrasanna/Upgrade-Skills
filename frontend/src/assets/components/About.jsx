import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    // 🎯 Dark & Light thee  support bg-base-200, text-base-content 
    <div className="min-h-screen bg-base-200 text-base-content py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* main heading section*/}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold sm:text-5xl">
            About <span className="text-pink-500">UpgradeSkills</span> 🔥
          </h1>
          <p className="text-lg opacity-80 max-w-2xl mx-auto">
            Our mission is to empower learners with top-notch technical knowledge and unlock their true coding potential.
          </p>
        </div>

        {/* The website  courses (Cards Section) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* card 1 */}
          <div className="bg-base-100 p-6 rounded-2xl shadow-md border border-base-300">
            <div className="text-3xl mb-3">🎓</div>
            <h3 className="text-xl font-bold mb-2">Expert-Led Courses</h3>
            <p className="text-sm opacity-70 leading-relaxed">
              Learn programming concepts from scratch with our structured, industry-relevant training modules and clear real-world projects.
            </p>
          </div>

          {/* card 2 */}
          <div className="bg-base-100 p-6 rounded-2xl shadow-md border border-base-300">
            <div className="text-3xl mb-3">🧠</div>
            <h3 className="text-xl font-bold mb-2">Aptitude & Reasoning</h3>
            <p className="text-sm opacity-70 leading-relaxed">
              Master logic-building, problem-solving, and core aptitude concepts with specialized video sections tailored for student placements.
            </p>
          </div>
        </div>

        {/* our vision section */}
        <div className="bg-base-100 p-8 rounded-2xl shadow-xl border border-base-300 text-center space-y-4">
          <h2 className="text-2xl font-bold">Why Choose Us? 🤔</h2>
          <p className="text-base opacity-80 max-w-3xl mx-auto leading-relaxed">
            We believe that high-quality technical education shouldn't be complicated or inaccessible. 
            At <b>UpgradeSkills</b>, we focus on breaking down dense code and logic into simple, bite-sized lessons, making it easy for every passionate tech learner to grow and upgrade their technical skills every single day!
          </p>
        </div>

        {/* Action button to get intio home or course */}
        <div className="text-center">
          <Link
            to="/"
            className="btn bg-pink-500 hover:bg-pink-600 border-none text-white font-bold px-8 py-3 rounded-lg transition duration-200"
          >
            Back to Home 🏠
          </Link>
        </div>

      </div>
    </div>
  );
};

export default About;