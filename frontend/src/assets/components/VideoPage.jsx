import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";

const VideoPage = () => {
  const { courseName } = useParams(); 

  // Our course videous database(youtube links)
  const videoData = {
    javascript: [
      { id: 1, title: "JavaScript Introduction & Setup", videoUrl: "https://www.youtube.com/embed/W6NZfCO5SIk" },
      { id: 2, title: "Variables & Data Types in JS", videoUrl: "https://www.youtube.com/embed/edwtb_Xv99w" },
      { id: 3, title: "Functions & Arrow Functions", videoUrl: "https://www.youtube.com/embed/g7Tmw_07660" },
    ],
    aptitude: [
      { id: 1, title: "Aptitude Tricks & Shortcuts", videoUrl: "https://www.youtube.com/embed/NbB3R0atAtA" },
      { id: 2, title: "Time and Work Problems", videoUrl: "https://www.youtube.com/embed/bbkZavC2tB0" },
    ],
    sql: [
      { id: 1, title: "SQL Basics Overview for Beginners", videoUrl: "https://www.youtube.com/embed/HXV3zeQKqGY" },
    ]
  };

  // with the browzer link the course will be taken
  const currentCourse = courseName ? courseName.toLowerCase().trim() : "";
  const currentVideos = videoData[currentCourse] || [];
  
  // the first video will be played default
  const [activeVideo, setActiveVideo] = useState(currentVideos[0] || null);

  // if another link came means this will be shouwn
  if (currentVideos.length === 0) {
    return (
      <div className="text-center py-24 text-xl font-bold bg-base-200 text-base-content min-h-screen">
        No videos found for <span className="text-pink-500 capitalize">"{courseName}"</span>! ❌
        <div className="mt-4">
          <Link to="/" className="btn bg-pink-500 text-white border-none btn-sm">Go to Home</Link>
        </div>
      </div>
    );
  }

  // if active video state null means
  if (!activeVideo && currentVideos.length > 0) {
    setActiveVideo(currentVideos[0]);
  }

  return (
    <div className="min-h-screen bg-base-200 text-base-content p-4 md:p-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        
        {/* bred count navigation */}
        <div className="mb-6 text-sm font-medium opacity-80">
          <Link to="/" className="text-pink-500 hover:underline">Home</Link> / <span className="capitalize">{courseName}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* left side main video player*/}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative pt-[56.25%] w-full rounded-2xl overflow-hidden shadow-2xl bg-black border border-base-300">
              {activeVideo && (
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={activeVideo.videoUrl}
                  title={activeVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              )}
            </div>
            <h1 className="text-2xl font-extrabold px-1">{activeVideo?.title}</h1>
          </div>

          {/* right side video play list*/}
          <div className="bg-base-100 rounded-2xl p-4 shadow-xl border border-base-300 max-h-[500px] overflow-y-auto">
            <h2 className="text-lg font-bold mb-4 border-b border-base-300 pb-2 capitalize">{courseName} Playlist 📚</h2>
            <div className="space-y-2">
              {currentVideos.map((video, index) => (
                <button
                  key={video.id}
                  onClick={() => setActiveVideo(video)}
                  className={`w-full text-left p-3 rounded-xl transition duration-200 flex items-center gap-3 ${
                    activeVideo?.id === video.id
                      ? "bg-pink-500 text-white font-bold shadow-md"
                      : "hover:bg-base-300 text-base-content opacity-90"
                  }`}
                >
                  <span className="text-xs opacity-60">0{index + 1}.</span>
                  <p className="text-sm truncate font-medium">{video.title}</p>
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default VideoPage;