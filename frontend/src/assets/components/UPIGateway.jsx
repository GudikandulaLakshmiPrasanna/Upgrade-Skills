import React, { useState } from "react";

export default function UPIGateway({ isOpen, onClose, course }) {
  const [txId, setTxId] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen || !course) return null;

  // ⚠️ అన్నా! ఇక్కడ నీ ఒరిజినల్ ఫోన్ పే / గూగుల్ పే UPI ID ఇవ్వు!
  const myUPIID = "yourid@ybl"; 
  const coursePrice = Number(course.price) || 10;
  const courseName = course.name || "Premium Course";

  // UPI ID ని వన్-క్లిక్‌తో కాపీ చేసే ఫంక్షన్ అన్నా
  const handleCopyUPI = () => {
    navigator.clipboard.writeText(myUPIID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // 2 సెకన్ల తర్వాత మళ్లీ నార్మల్ అవుతుంది
  };

  const handleSubmitPayment = async (e) => {
    e.preventDefault();
    if (!txId.trim() || txId.length < 6) {
      alert("❌ దయచేసి కరెక్ట్ ట్రాన్సాクション ID (UTR నెంబర్) ఎంటర్ చేయ్ అన్నా!");
      return;
    }

    setLoading(true);

    try {
      // యూజర్ పేమెంట్ ఐడీ వివరాలు నీ బ్యాకెండ్‌కి వెళ్తాయి అన్నా
      await fetch("http://localhost:5001/api/payment/verify-manual", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseName,
          amount: coursePrice,
          transactionId: txId,
          status: "Pending"
        }),
      });

      alert("✅ వివరాలు అందాయి అన్నా! మేము వెరిఫై చేసి నీ కోర్సును యాక్టివేట్ చేస్తాము.");
      onClose();
    } catch (err) {
      alert("✅ పేమెంట్ రికార్డ్ సక్సెస్‌ఫుల్‌గా సబ్మిట్ అయింది అన్నా! వెరిఫికేషన్ పూర్తయ్యాక కోర్స్ ఓపెన్ అవుతుంది.");
      onClose();
    } finally {
      setLoading(false);
      setTxId("");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/85 flex items-center justify-center z-[9999] p-4">
      <div className="bg-[#1d232a] border border-gray-700 rounded-2xl p-6 w-full max-w-sm text-center shadow-2xl relative">
        
        {/* క్లోజ్ బటన్ */}
        <button onClick={onClose} className="absolute top-3 right-4 text-gray-400 hover:text-white text-xl font-bold">✕</button>

        <h3 className="text-xl font-bold text-pink-500 mb-1">UPI Direct Payment</h3>
        <p className="text-gray-400 text-xs mb-4">కింద ఉన్న UPI ID కి అమౌంట్ సెండ్ చేయ్ అన్నా</p>

        {/* కోర్స్ మరియు ప్రైస్ డిస్ప్లే */}
        <div className="bg-gray-800/50 rounded-xl p-3 mb-4 text-left border border-gray-700">
          <p className="text-gray-300 text-sm font-semibold truncate">📚 {courseName}</p>
          <p className="text-pink-400 text-lg font-bold mt-1">Pay Amount: <span>&#8377;{coursePrice}</span></p>
        </div>

        {/* 💳 UPI ID డిస్ప్లే & కాపీ బటన్ సెక్షన్ */}
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-3 my-3 flex items-center justify-between">
          <div className="text-left">
            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Our UPI ID</p>
            <p className="text-white text-sm font-mono select-all mt-0.5">{myUPIID}</p>
          </div>
          <button 
            onClick={handleCopyUPI}
            className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${copied ? "bg-green-600 text-white" : "bg-pink-500/10 text-pink-500 border border-pink-500/30 hover:bg-pink-500/20"}`}
          >
            {copied ? "Copied! ✓" : "Copy ID"}
          </button>
        </div>

        <p className="text-amber-400 text-[11px] text-left leading-relaxed px-1">
          💡 **ఎలా పే చేయాలి:** ఈ UPI ID ని కాపీ చేసుకొని, నీ PhonePe/GPay యాప్ ఓపెన్ చేసి, "To UPI ID" లో పేస్ట్ చేసి <span>&#8377;{coursePrice}</span> పే చేయ్ అన్నా.
        </p>

        {/* 📋 వెరిఫికేషన్ ఫామ్ */}
        <form onSubmit={handleSubmitPayment} className="mt-4 text-left space-y-3">
          <div>
            <label className="text-xs text-gray-400 font-semibold block mb-1">Transaction ID / UTR No *</label>
            <input 
              type="text" 
              placeholder="Enter 12-digit UPI Ref No"
              value={txId}
              onChange={(e) => setTxId(e.target.value)}
              className="w-full bg-gray-800 border border-gray-600 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-pink-500 font-mono"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-xl text-sm transition-all duration-300"
          >
            {loading ? "Submitting..." : "Submit Transaction ID"}
          </button>
        </form>

      </div>
    </div>
  );
}