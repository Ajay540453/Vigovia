import { Plane } from "lucide-react";

export const FlightSummary = () => (
  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
    <div className="flex items-center gap-3 mb-4">
      <Plane className="w-6 h-6 text-blue-600" />
      <h3 className="text-2xl font-bold text-gray-800">Flight Summary</h3>
    </div>
    <div className="space-y-3">
      <div className="flex justify-between">
        <span className="text-gray-600">Flight Number</span>
        <span className="font-semibold">AI-101</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-600">Departure</span>
        <span className="font-semibold">10:30 AM</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-600">Arrival</span>
        <span className="font-semibold">6:45 PM</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-600">Duration</span>
        <span className="font-semibold">4h 15m</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-600">Seat</span>
        <span className="font-semibold">12A</span>
      </div>
    </div>
  </div>
);