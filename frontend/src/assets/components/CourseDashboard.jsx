import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function CourseDashboard() {
  const { id } = useParams(); 
  const [materials, setMaterials] = useState(null);
  const [activePdf, setActivePdf] = useState("");
  const [loading, setLoading] = useState(true);

  // Helper function to convert Google Drive URLs to embeddable preview links
  const getEmbeddablePdfUrl = (url) => {
    if (!url) return "";
    
    // Check if link is a Google Drive URL
    if (url.includes("drive.google.com")) {
      // Replace /view, /edit, or trailing query params with /preview for clean embedding
      return url.replace(/\/view.*$/, "/preview").replace(/\/edit.*$/, "/preview");
    }
    return url;
  };

  useEffect(() => {
    setLoading(true);

    // Fetch course materials from backend API
    axios.get(`http://localhost:5001/api/course-material/${id}`)
      .then((res) => {
        if (res.data?.success && res.data?.material) {
          const data = res.data.material;
          setMaterials(data);
          
          // Set the first PDF file of the first module as default active PDF
          if (data?.modules?.[0]?.files?.[0]) {
            setActivePdf(data.modules[0].files[0].fileUrl);
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching PDFs from primary endpoint:", err);
        
        // Fallback retry using plural endpoint route in case of 404
        axios.get(`http://localhost:5001/api/course-materials/${id}`)
          .then((res) => {
            if (res.data?.success && res.data?.material) {
              const data = res.data.material;
              setMaterials(data);
              if (data?.modules?.[0]?.files?.[0]) {
                setActivePdf(data.modules[0].files[0].fileUrl);
              }
            }
            setLoading(false);
          })
          .catch((fallbackErr) => {
            console.error("Error fetching PDFs from fallback endpoint:", fallbackErr);
            setLoading(false);
          });
      });
  }, [id]);

  if (loading) {
    return (
      <div className="h-screen bg-gray-900 text-white flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <h2 className="text-lg font-semibold">Loading Course Material...</h2>
        </div>
      </div>
    );
  }

  if (!materials) {
    return (
      <div className="h-screen bg-gray-900 text-white flex justify-center items-center">
        <h2 className="text-lg font-semibold text-red-400">No course material found for this ID.</h2>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-900 text-white pt-20 p-4 gap-4">
      {/* Left Sidebar: Modules & PDF List */}
      <div className="w-1/3 border-r border-gray-700 p-4 overflow-y-auto">
        <h2 className="text-xl font-bold text-pink-500 mb-4">{materials.courseName || "Course Modules"}</h2>
        
        {materials.modules && materials.modules.map((mod, index) => (
          <div key={index} className="mb-4 bg-gray-800/40 p-3 rounded-lg border border-gray-800">
            <h3 className="font-semibold text-md text-amber-400 mb-2">{mod.moduleName}</h3>
            <ul className="space-y-2">
              {mod.files && mod.files.map((file, fIndex) => (
                <li key={fIndex}>
                  <button
                    onClick={() => setActivePdf(file.fileUrl)}
                    className={`w-full text-left p-2.5 rounded text-sm flex items-center justify-between transition-all ${
                      activePdf === file.fileUrl ? "bg-pink-600 text-white font-medium" : "bg-gray-800 hover:bg-gray-700 text-gray-300"
                    }`}
                  >
                    <span className="truncate pr-2">📄 {file.title}</span>
                    
                    {/* External Open Button */}
                    <a 
                      href={file.fileUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs bg-gray-700 hover:bg-gray-600 px-2 py-1 rounded text-gray-200 shrink-0 border border-gray-600"
                    >
                      ↗️ Open
                    </a>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Right Area: PDF Viewer Frame */}
      <div className="w-2/3 p-2 flex flex-col h-full">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-bold text-green-400">PDF Viewer</h3>
          {activePdf && (
            <a 
              href={activePdf} 
              target="_blank" 
              rel="noreferrer" 
              className="text-xs bg-pink-600 hover:bg-pink-500 text-white font-medium px-3 py-1.5 rounded transition"
            >
              Open Fullscreen ↗
            </a>
          )}
        </div>

        {activePdf ? (
          <div className="w-full h-full rounded-lg border border-gray-700 bg-gray-800 overflow-hidden relative">
            <iframe
              src={getEmbeddablePdfUrl(activePdf)}
              title="PDF Document Viewer"
              className="w-full h-full border-none bg-white"
              allow="autoplay"
            />
          </div>
        ) : (
          <div className="flex items-center justify-center h-full bg-gray-800/50 rounded-lg border border-dashed border-gray-700 text-gray-400">
            <p>Please select a PDF document from the sidebar to view.</p>
          </div>
        )}
      </div>
    </div>
  );
}