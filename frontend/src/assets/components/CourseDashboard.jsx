import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ModuleAccordion from "./ModuleAccordion";

export default function CourseDashboard() {
  const { courseId } = useParams(); // URL నుండి కోర్స్ ID తీసుకుంటుంది
  const navigate = useNavigate();
  const [materialData, setMaterialData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // బ్యాకెండ్ నుండి సబ్జెక్ట్ యొక్క 100 మోడ్యూల్స్ డేటాని లాగుతుంది అన్నా
    fetch(`http://localhost:5001/api/course-material/${courseId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setMaterialData(data.material);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [courseId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#15191e] flex flex-col items-center justify-center text-white gap-2">
        <span className="loading loading-spinner loading-lg text-pink-500"></span>
        <p className="text-gray-400 text-sm">Loading 500+ Study Materials...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#15191e] text-white pt-28 px-4 md:px-10 pb-10 text-left">
      <button 
        onClick={() => navigate(-1)} 
        className="mb-4 text-xs font-bold text-gray-400 hover:text-white flex items-center gap-1"
      >
        ← Back to Courses
      </button>

      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-pink-500 mb-1">
          {materialData ? materialData.courseName : "Course Study Portal"}
        </h1>
        <p className="text-gray-400 text-sm mb-6">అన్ని మోడ్యూల్స్ మరియు స్టడీ నోట్స్ కింద ఉన్నాయి అన్నా. క్లిక్ చేసి డౌన్‌లోడ్ చేసుకోండి.</p>

        {/* 📋 100 మోడ్యూల్స్ లూప్ ఇక్కడ తిరుగుతుంది అన్నా */}
        <div className="mt-4">
          {materialData && materialData.modules && materialData.modules.length > 0 ? (
            materialData.modules.map((mod, index) => (
              <ModuleAccordion key={mod._id || index} module={mod} />
            ))
          ) : (
            <div className="bg-gray-950 p-6 text-center border border-gray-800 rounded-2xl text-gray-400">
              ❌ ఈ కోర్సుకు ఇంకా మెటీరియల్స్ లింక్ చేయలేదు అన్నా!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}