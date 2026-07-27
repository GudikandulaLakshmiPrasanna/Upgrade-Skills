import React, { useEffect, useState } from "react";
import Card from "./Card"; 

const CoursePaid = () => {
  const [paidCourses, setPaidCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        // 🎯 నీ కరెక్ట్ బ్యాకెండ్ API ద్వారా డేటా తెచ్చుకుంటున్నాం
        const response = await fetch("http://localhost:5001/api/books");
        const data = await response.json();
        
        console.log("మొంగోడిబి నుండి వచ్చిన ఒరిజినల్ డేటా అన్నా:", data);
        
        // 🎯 డేటా మొత్తాన్ని కార్డ్స్ కి పంపుతున్నాం
        setPaidCourses(data); 
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return <div className="text-center mt-28 text-xl font-semibold text-white">కోర్సులు లోడ్ అవుతున్నాయి...</div>;
  }

  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 text-white">
      <div className="mt-28 text-center">
        <h1 className="text-2xl font-semibold md:text-4xl text-white">Our Courses 🔥</h1>
        <p className="mt-4 text-gray-400">లైవ్ మొంగోడిబి డేటాబేస్ నుండి లోడ్ అవుతున్న కోర్సులు.</p>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {paidCourses.length > 0 ? (
          paidCourses.map((item) => (
            <Card item={item} key={item._id || item.id} />
          ))
        ) : (
          <div className="text-center col-span-3 text-gray-400">కోర్సులు ఏవీ లేవు అన్నయ్యా!</div>
        )}
      </div>
    </div>
  );
};

export default CoursePaid;