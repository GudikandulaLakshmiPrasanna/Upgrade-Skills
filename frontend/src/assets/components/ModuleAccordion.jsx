import React, { useState } from "react";

export default function ModuleAccordion({ module }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-700 bg-gray-900/50 rounded-xl overflow-hidden mb-3 transition-all duration-300">
      {/* మోడ్యూల్ హెడర్ బటన్ */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 text-left font-semibold text-white hover:bg-gray-850 transition-colors"
      >
        <span className="flex items-center gap-2">
          <span className="text-pink-500">📁</span> {module.moduleName}
        </span>
        <span className={`text-gray-400 transform transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
          ▼
        </span>
      </button>

      {/* 🎯 లోపల ఉండే 5 ఫైల్స్ లిస్ట్ - ఓపెన్ చేసినప్పుడు మాత్రమే లోడ్ అవుతుంది అన్నా */}
      {isOpen && (
        <div className="p-3 bg-[#15191e] border-t border-gray-800 space-y-2 animate-fadeIn">
          {module.files && module.files.map((file, idx) => (
            <div 
              key={file._id || idx} 
              className="flex justify-between items-center p-2.5 bg-gray-950 rounded-lg border border-gray-850 hover:border-gray-700 transition-all"
            >
              <span className="text-gray-300 text-sm flex items-center gap-2">
                <span className="text-green-500">📄</span> {file.title}
              </span>
              {/* డౌన్‌లోడ్ బటన్ */}
              <button
                onClick={() => window.open(file.fileUrl, "_blank")}
                className="text-xs bg-green-500/10 text-green-400 border border-green-500/30 hover:bg-green-500 hover:text-white px-3 py-1.5 rounded-md font-bold transition-all"
              >
                Download
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}