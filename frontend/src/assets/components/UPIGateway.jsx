import React, { useState } from "react";

export default function UPIGateway({ isOpen, onClose, course }) {
  const [txId, setTxId] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen || !course) return null;

  // here the original UPI ID !
  const myUPIID = "yourid@ybl"; 
  const coursePrice = Number(course.price) || 10;
  const courseName = course.name || "Premium Course";

  // UPI ID with one click the copy function
  const handleCopyUPI = () => {
    navigator.clipboard.writeText(myUPIID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); //  after 2  section it will be normal
  };

  const handleSubmitPayment = async (e) => {
    e.preventDefault();
    if (!txId.trim() || txId.length < 6) {
      alert("give me correctt transaction ID (UTR number) enter!");
      return;
    }

    setLoading(true);

    try {
      // user payment ID gives to backend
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

      alert("the Information is sended we will verify and active the course.");
      onClose();
    } catch (err) {
      alert("The payment record is succesfullyy recorded after verufication the course will be opened.");
      onClose();
    } finally {
      setLoading(false);
      setTxId("");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/85 flex items-center justify-center z-[9999] p-4">
      <div className="bg-[#1d232a] border border-gray-700 rounded-2xl p-6 w-full max-w-sm text-center shadow-2xl relative">
        
        {/* close button */}
        <button onClick={onClose} className="absolute top-3 right-4 text-gray-400 hover:text-white text-xl font-bold">✕</button>

        <h3 className="text-xl font-bold text-pink-500 mb-1">UPI Direct Payment</h3>
        <p className="text-gray-400 text-xs mb-4">కింద ఉన్న UPI ID కి అమౌంట్ సెండ్ చేయ్ అన్నా</p>

        {/* course and price display */}
        <div className="bg-gray-800/50 rounded-xl p-3 mb-4 text-left border border-gray-700">
          <p className="text-gray-300 text-sm font-semibold truncate">📚 {courseName}</p>
          <p className="text-pink-400 text-lg font-bold mt-1">Pay Amount: <span>&#8377;{coursePrice}</span></p>
        </div>

        {/* 💳 UPI ID display and copy section */}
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
        How to pay:this UPI ID  copy, your PhonePe/GPay open it, "To UPI ID" and paste it <span>&#8377;{coursePrice}</span> Please pay
        </p>

        {/* 📋 verification form  */}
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