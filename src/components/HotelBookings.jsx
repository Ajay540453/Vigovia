import { Hotel } from "lucide-react";

export const HotelBookings = () => (
  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
    <div className="flex items-center gap-3 mb-4">
      <Hotel className="w-6 h-6 text-green-600" />
      <h3 className="text-2xl font-bold text-gray-800">Hotel Bookings</h3>
    </div>
    <div className="space-y-4">
      <div className="border rounded-lg p-4">
        <h4 className="font-semibold text-lg mb-2">Marina Bay Sands</h4>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <p className="text-gray-600">Check-in</p>
            <p className="font-semibold">01/11/2025</p>
          </div>
          <div>
            <p className="text-gray-600">Check-out</p>
            <p className="font-semibold">05/11/2025</p>
          </div>
          <div>
            <p className="text-gray-600">Rooms</p>
            <p className="font-semibold">2</p>
          </div>
          <div>
            <p className="text-gray-600">Price</p>
            <p className="font-semibold">$2,400</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);