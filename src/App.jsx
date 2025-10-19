import React, { useRef, useState } from "react";
import { Download, Plane, Hotel, Activity, CreditCard, MapPin, Users } from "lucide-react";

// TripOverview Component
const TripOverview = ({ trip }) => (
  <div className="transform transition-all duration-500 hover:scale-105 hover:shadow-2xl">
    <div className="bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white p-8 rounded-2xl shadow-lg border-2 border-blue-300 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <MapPin className="w-8 h-8 animate-bounce" />
        <h2 className="text-4xl font-black">{trip.title}</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "From", value: trip.departureFrom, icon: "📍" },
          { label: "To", value: trip.destination, icon: "🎯" },
          { label: "Departure", value: trip.departureDate, icon: "📅" },
          { label: "Travelers", value: `${trip.travelers} people`, icon: "👥" },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/20 backdrop-blur-md p-4 rounded-xl border border-white/30 transform transition hover:scale-110">
            <p className="text-blue-100 text-sm font-semibold mb-2">{item.icon} {item.label}</p>
            <p className="text-2xl font-bold">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// FlightSummary Component
const FlightSummary = () => (
  <div className="transform transition-all duration-500 hover:scale-105 hover:shadow-2xl">
    <div className="bg-gradient-to-br from-cyan-400 to-blue-600 text-white p-8 rounded-2xl shadow-lg border-2 border-cyan-300 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-white/20 p-3 rounded-lg backdrop-blur-md">
          <Plane className="w-6 h-6 animate-pulse" />
        </div>
        <h3 className="text-3xl font-black">✈️ Flight Summary</h3>
      </div>
      <div className="space-y-4">
        {[
          { label: "Flight Number", value: "AI-101", icon: "🎫" },
          { label: "Departure", value: "10:30 AM", icon: "⏰" },
          { label: "Arrival", value: "6:45 PM", icon: "📍" },
          { label: "Duration", value: "4h 15m", icon: "⏱️" },
          { label: "Seat", value: "12A", icon: "🪑" },
        ].map((item, idx) => (
          <div key={idx} className="flex justify-between items-center bg-white/10 p-4 rounded-lg border border-white/20 hover:bg-white/20 transition">
            <span className="font-semibold">{item.icon} {item.label}</span>
            <span className="font-bold text-lg">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// HotelBookings Component
const HotelBookings = () => (
  <div className="transform transition-all duration-500 hover:scale-105 hover:shadow-2xl">
    <div className="bg-gradient-to-br from-emerald-400 to-green-600 text-white p-8 rounded-2xl shadow-lg border-2 border-emerald-300 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-white/20 p-3 rounded-lg backdrop-blur-md">
          <Hotel className="w-6 h-6 animate-pulse" />
        </div>
        <h3 className="text-3xl font-black">🏨 Hotel Bookings</h3>
      </div>
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-white/40 transition">
        <h4 className="font-black text-2xl mb-4">Marina Bay Sands ⭐⭐⭐⭐⭐</h4>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Check-in", value: "01/11/2025", icon: "🔓" },
            { label: "Check-out", value: "05/11/2025", icon: "🔒" },
            { label: "Rooms", value: "2", icon: "🚪" },
            { label: "Price", value: "$2,400", icon: "💰" },
          ].map((item, idx) => (
            <div key={idx} className="bg-white/20 p-3 rounded-lg border border-white/30">
              <p className="text-emerald-100 text-sm font-semibold mb-1">{item.icon} {item.label}</p>
              <p className="font-bold text-lg">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ActivityTable Component
const ActivityTable = () => (
  <div className="transform transition-all duration-500 hover:scale-105 hover:shadow-2xl">
    <div className="bg-gradient-to-br from-orange-400 to-red-600 text-white p-8 rounded-2xl shadow-lg border-2 border-orange-300 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-white/20 p-3 rounded-lg backdrop-blur-md">
          <Activity className="w-6 h-6 animate-pulse" />
        </div>
        <h3 className="text-3xl font-black">🎭 Activities & Attractions</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-white/30 bg-white/10 backdrop-blur-md">
              <th className="text-left py-3 px-4 font-black">Activity</th>
              <th className="text-left py-3 px-4 font-black">Date</th>
              <th className="text-left py-3 px-4 font-black">Time</th>
              <th className="text-left py-3 px-4 font-black">Cost</th>
            </tr>
          </thead>
          <tbody>
            {[
              { name: "Gardens by the Bay 🌸", date: "02/11/2025", time: "4:00 PM", cost: "$60" },
              { name: "Singapore Zoo 🦁", date: "03/11/2025", time: "9:00 AM", cost: "$45" },
              { name: "Sentosa Island 🏝️", date: "04/11/2025", time: "10:00 AM", cost: "$55" },
            ].map((activity, idx) => (
              <tr key={idx} className="border-b border-white/20 hover:bg-white/10 transition">
                <td className="py-3 px-4 font-semibold">{activity.name}</td>
                <td className="py-3 px-4 font-semibold">{activity.date}</td>
                <td className="py-3 px-4 font-semibold">{activity.time}</td>
                <td className="py-3 px-4 font-bold text-lg">{activity.cost}</td>
              </tr>
            ))}
            <tr className="bg-white/20 backdrop-blur-md border-t-2 border-white/30">
              <td colSpan="3" className="py-3 px-4 font-black text-lg">Total Activities</td>
              <td className="py-3 px-4 font-black text-xl">$160</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

// PaymentPlan Component
const PaymentPlan = () => (
  <div className="transform transition-all duration-500 hover:scale-105 hover:shadow-2xl">
    <div className="bg-gradient-to-br from-violet-500 to-purple-700 text-white p-8 rounded-2xl shadow-lg border-2 border-violet-300 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-white/20 p-3 rounded-lg backdrop-blur-md">
          <CreditCard className="w-6 h-6 animate-pulse" />
        </div>
        <h3 className="text-3xl font-black">💳 Payment Plan</h3>
      </div>
      <div className="space-y-3">
        {[
          { label: "Flight (4 travelers)", value: "$1,200", icon: "✈️" },
          { label: "Hotel (4 nights)", value: "$2,400", icon: "🏨" },
          { label: "Activities", value: "$160", icon: "🎭" },
        ].map((item, idx) => (
          <div key={idx} className="flex justify-between items-center bg-white/10 p-4 rounded-lg border border-white/20 hover:bg-white/20 transition">
            <span className="font-semibold text-lg">{item.icon} {item.label}</span>
            <span className="font-bold text-xl">{item.value}</span>
          </div>
        ))}
        <div className="bg-gradient-to-r from-yellow-300 to-orange-300 text-purple-900 p-4 rounded-lg border-2 border-yellow-400 mt-4">
          <div className="flex justify-between items-center">
            <span className="font-black text-xl">💰 Total Amount</span>
            <span className="font-black text-3xl">$3,760</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Footer Component
const Footer = () => (
  <div className="transform transition-all duration-500 hover:scale-105">
    <div className="bg-gradient-to-r from-gray-800 to-black text-white p-8 rounded-2xl shadow-lg border-2 border-gray-600 text-center">
      <p className="text-2xl font-black mb-2">✨ Have a great trip! ✨</p>
      <p className="text-gray-300 text-lg mb-4">For more information, visit vigovia.com</p>
      <p className="text-gray-500">Itinerary Generated - October 19, 2025</p>
    </div>
  </div>
);

// Main App Component
export default function App() {
  const pdfRef = useRef();
  const [tripData] = useState({
    user: "Rahul",
    title: "Singapore Itinerary",
    departureFrom: "Mumbai",
    departureDate: "31/10/2025",
    arrivalDate: "01/11/2025",
    destination: "Singapore",
    travelers: 4,
  });

  const generatePDF = () => {
    const element = pdfRef.current;
    if (!element) return;

    try {
      // Create a new window for printing
      const printWindow = window.open('', '', 'height=600,width=800');
      printWindow.document.write(element.innerHTML);
      printWindow.document.close();
      
      // Trigger print dialog
      setTimeout(() => {
        printWindow.print();
      }, 250);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Could not generate PDF. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-4">
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-7xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-3 animate-pulse">
            vigovia
          </h1>
          <p className="text-2xl font-black text-purple-300 mb-2">PLAN.PACK.GO</p>
          <p className="text-lg text-gray-300">Welcome, <span className="font-bold text-blue-300">{tripData.user}</span>! 👋</p>
        </div>

        {/* Content to PDF - Separate Containers */}
        <div ref={pdfRef} className="space-y-6">
          <TripOverview trip={tripData} />
          <FlightSummary />
          <HotelBookings />
          <ActivityTable />
          <PaymentPlan />
          <Footer />
        </div>

        {/* Download Button */}
        <div className="text-center mt-12">
          <button
            onClick={generatePDF}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-10 py-4 rounded-full hover:shadow-2xl hover:shadow-purple-500 transition-all shadow-lg transform hover:scale-110 cursor-pointer text-lg font-black border-2 border-purple-300 animate-pulse"
          >
            <Download className="w-6 h-6" />
            Download Itinerary PDF
          </button>
        </div>
      </div>
    </div>
  );
}