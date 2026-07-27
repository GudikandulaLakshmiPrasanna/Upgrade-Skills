import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function CourseVideo() {
  const { id, courseName } = useParams(); 
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activePdf, setActivePdf] = useState(""); 
  const [openModule, setOpenModule] = useState(0); 

  useEffect(() => {
    
    // without login it will be stopped here
    const isUserLoggedIn = localStorage.getItem("Users");
    
    if (!isUserLoggedIn) {
      alert("To see the course materials you should login!");
      
      // fast send to home page.
      navigate("/"); 
      
      // login popup on screen
      setTimeout(() => {
        const modal = document.getElementById("login_modal");
        if (modal) modal.showModal();
      }, 500);
      
      return; // 
    }

    const urlParam = id || courseName;
    if (!urlParam) {
      setLoading(false);
      return;
    }

    // from databasee 1-- moduless data is taken
    fetch("http://localhost:5001/api/books")
      .then((res) => res.json())
      .then((list) => {
        const found = list.find(
          (item) =>
            item._id === urlParam || 
            item.name.toLowerCase().replace("material", "").trim() === urlParam.toLowerCase().trim() ||
            item.name.toLowerCase().trim() === urlParam.toLowerCase().trim()
        );

        if (found) {
          setCourse(found);
          if (found.modules?.[0]?.files?.[0]) {
            setActivePdf(found.modules[0].files[0].fileUrl);
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Database Fetch Error:", err);
        setLoading(false);
      });
  }, [id, courseName, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#15191e] flex flex-col items-center justify-center text-white gap-2">
        <span className="loading loading-spinner loading-lg text-pink-500"></span>
        <p className="text-gray-400">Loading Material Modules...</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-[#15191e] text-white flex flex-col items-center justify-center gap-4">
        <p className="text-gray-400">The course information not known yet!</p>
        <button onClick={() => navigate(-1)} className="bg-pink-500 px-4 py-2 rounded-xl text-xs font-bold">Go Back</button>
      </div>
    );
  }

  return (
    <div className="max-w-screen-xl container mx-auto md:px-20 px-4 py-24 text-white min-h-screen">
      <button 
        onClick={() => navigate(-1)} 
        className="mb-6 border border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white px-4 py-2 rounded-lg font-medium transition-all"
      >
        ⬅️ Back to Courses
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/*  pdf view section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#1d232a] rounded-2xl overflow-hidden shadow-2xl border border-gray-800 h-[650px] flex items-center justify-center p-1">
            {activePdf ? (
              <iframe 
                src={activePdf} 
                title="Course Document"
                className="w-full h-full rounded-xl border-none bg-white"
              />
            ) : (
              <div className="text-center p-6">
                <div className="text-5xl mb-4">📚</div>
                <h2 className="text-2xl font-bold text-pink-500">Material Coming Soon!</h2>
                <p className="text-gray-400 text-sm">For this coursee the files are not link yet.</p>
              </div>
            )}
          </div>
          
          <h1 className="text-2xl md:text-3xl font-bold uppercase text-white mt-4">
            {course.name} Premium Material 📖
          </h1>
          <p className="text-gray-400 text-sm">
            you can view your notes or download !
          </p>
        </div>

        {/* modules and files */}
        <div className="space-y-4 max-h-[750px] overflow-y-auto pr-2 custom-scrollbar">
          <h2 className="text-xl font-bold text-pink-500 border-b border-gray-700 pb-2">Course Modules</h2>
          
          {course.modules && course.modules.map((mod, modIdx) => (
            <div key={modIdx} className="bg-[#1e293b] border border-gray-800 rounded-xl overflow-hidden">
              <button 
                onClick={() => setOpenModule(openModule === modIdx ? null : modIdx)}
                className="w-full p-4 text-left flex justify-between items-center hover:bg-gray-800 transition-all"
              >
                <span className="text-sm font-bold flex items-center gap-2">
                  <span className="text-pink-500">📁</span> {mod.moduleName}
                </span>
                <span className="text-xs">{openModule === modIdx ? "▲" : "▼"}</span>
              </button>

              {openModule === modIdx && (
                <div className="bg-[#12161a] p-2 space-y-1">
                  {mod.files.map((file, fileIdx) => (
                    <div 
                      key={fileIdx}
                      className={`flex justify-between items-center p-3 rounded-lg border cursor-pointer transition-all ${activePdf === file.fileUrl ? "border-pink-500 bg-pink-500/10" : "border-gray-800 hover:border-gray-600"}`}
                      onClick={() => setActivePdf(file.fileUrl)}
                    >
                      <span className="text-xs text-gray-300">📄 {file.title}</span>
                      <a 
                        href={file.fileUrl} 
                        download 
                        className="text-[10px] bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
                        onClick={(e) => e.stopPropagation()} 
                      >
                        Download
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default CourseVideo;