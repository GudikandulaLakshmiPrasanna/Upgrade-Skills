import React, { useEffect, useState } from "react";
import Card from "./Card"; 

const CoursePaid = () => {
  // State to store fetched courses and loading state
  const [paidCourses, setPaidCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Function to fetch course data from backend API
    const fetchCourses = async () => {
      try {
        const response = await fetch("http://localhost:5001/api/books");
        const data = await response.json();
        
        console.log("Fetched courses data from backend:", data);

        // Optional filter if you want to display paid courses only:
        // const paidOnly = data.filter((course) => course.category !== "Free");

        setPaidCourses(data); 
        setLoading(false);
      } catch (error) {
        console.error("Error fetching course data:", error);
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  // Show loading indicator while fetching data
  if (loading) {
    return (
      <div className="text-center mt-28 text-xl font-semibold text-white">
        The courses are loading...
      </div>
    );
  }

  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 text-white">
      {/* Header Section */}
      <div className="mt-28 text-center">
        <h1 className="text-2xl font-semibold md:text-4xl text-white">Our Courses 🔥</h1>
        <p className="mt-4 text-gray-400">Available Courses from Database</p>
      </div>

      {/* Courses Grid Layout */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {paidCourses.length > 0 ? (
          paidCourses.map((item) => (
            <Card item={item} key={item._id || item.id} />
          ))
        ) : (
          <div className="text-center col-span-3 text-gray-400">
            No courses available
          </div>
        )}
      </div>
    </div>
  );
};

export default CoursePaid;