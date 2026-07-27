import React from 'react';
import { useNavigate } from 'react-router-dom'; // 🎯 లింక్ నావిగేషన్ కోసం దీన్ని యాడ్ చేశాను అన్నా

const Card = ({ item }) => {
  const navigate = useNavigate(); // 🎯 నావిగేట్ ఫంక్షన్ క్రియేట్ చేశాం

  // 🎯 🌟 మొంగోడిబి లో ప్రైస్ 0 లేదా అంతకంటే తక్కువ ఉంటే దాన్ని FREE కింద చూపిస్తాం అన్నా
  const isFree = Number(item?.price) === 0;

  // 🎯 🌟 ఇక్కడ అసలైన మ్యాజిక్ లాజిక్ రాశాను అన్నా!
  const handleEnrollClick = () => {
    // నువ్వు Login.jsx లో సేవ్ చేసిన "Users" కీ ని ఇక్కడ చెక్ చేస్తున్నాం అన్నా
    const isUserLoggedIn = localStorage.getItem("Users");

    if (!isUserLoggedIn) {
      alert("అన్నా! కోర్సు లోపల ఉన్న డాక్యుమెంట్స్ చూడాలంటే ముందుగా లాగిన్ అవ్వాలి!");
      
      // ఒకవేళ లాగిన్ అవ్వకపోతే... నీ Login.jsx లో ఉన్న తెల్లటి మోడల్ పాప్-అప్ ని ఆటోమేటిక్‌గా ఓపెన్ చేస్తుంది!
      const modal = document.getElementById("login_modal");
      if (modal) {
        modal.showModal();
      }
    } else {
      // యూజర్ ఆల్రెడీ లాగిన్ అయి ఉంటే... నేరుగా కోర్స్ ఐడీతో మన కొత్త మెటీరియల్ పేజీకి పంపించేస్తుంది!
      navigate(`/course-video/${item._id}`);
    }
  };

  return (
    <div className="my-4 p-3">
      {/* నీ ఒరిజినల్ డిజైన్ బోర్డర్స్ మరియు షాడోస్ అలాగే ఉంచాను అన్నా */}
      <div className="card bg-base-100 w-92 shadow-xl hover:scale-105 transition-all duration-200 border text-white dark:bg-slate-900 dark:border-slate-800">
        
        {/* కోర్సు ఇమేజ్ */}
        <figure className="px-6 pt-6">
          <img
            src={item?.image} 
            alt={item?.name}
            className="rounded-xl h-48 w-full object-cover" 
          />
        </figure>

        <div className="card-body">
          {/* కోర్సు పేరు మరియు బ్యాడ్జ్ */}
          <h2 className="card-title flex justify-between items-center text-xl font-bold">
            {item?.name}
            <div className={`badge border-none text-white text-xs px-2 py-1 rounded font-bold ${isFree ? 'bg-green-600' : 'bg-orange-500'}`}>
              {isFree ? "FREE" : "BUY"}
            </div>
          </h2>
          
          {/* కోర్సు డిస్క్రిప్షన్ */}
          <p className="text-sm text-gray-400 mt-2 h-12 overflow-hidden">
            {item?.title || "Learn this course to improve your skills."}
          </p>
          
          {/* 🎯 ప్రైస్ మరియు Buy Now బటన్ సెక్షన్ */}
          <div className="card-actions flex justify-between items-center mt-4">
            
            {/* 🎯 🌟 ఇక్కడ ప్రైస్ 0 ఉంటే Free అని వస్తుంది, లేదంటే మొంగోడిబి లో నువ్వు పెట్టిన ప్రైస్ వస్తుంది */}
            <div className="border border-gray-600 px-3 py-1 rounded text-sm font-semibold">
              {isFree ? "Free" : `₹${item?.price}`}
            </div>
            
            {/* 🎯 🌟 ఇక్కడ బటన్ కి onClick కనెక్ట్ చేసాను అన్నా! స్టూడెంట్ దీన్ని క్లిక్ చేయగానే లాగిన్ చెక్ జరుగుతుంది */}
            <button 
              onClick={handleEnrollClick}
              className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-4 py-1.5 rounded-lg font-medium text-sm transition-all cursor-pointer"
            >
              {isFree ? "Enroll Free" : "Buy Now"}
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;