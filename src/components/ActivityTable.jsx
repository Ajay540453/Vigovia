import { Activity } from "lucide-react";

export const ActivityTable = () => (
  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-500">
    <div className="flex items-center gap-3 mb-4">
      <Activity className="w-6 h-6 text-orange-600" />
      <h3 className="text-2xl font-bold text-gray-800">Activities</h3>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b-2 border-gray-300">
            <th className="text-left py-2 px-2 font-semibold">Activity</th>
            <th className="text-left py-2 px-2 font-semibold">Date</th>
            <th className="text-left py-2 px-2 font-semibold">Time</th>
            <th className="text-left py-2 px-2 font-semibold">Cost</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="py-2 px-2">Gardens by the Bay</td>
            <td className="py-2 px-2">02/11/2025</td>
            <td className="py-2 px-2">4:00 PM</td>
            <td className="py-2 px-2">$60</td>
          </tr>
          <tr className="border-b">
            <td className="py-2 px-2">Singapore Zoo</td>
            <td className="py-2 px-2">03/11/2025</td>
            <td className="py-2 px-2">9:00 AM</td>
            <td className="py-2 px-2">$45</td>
          </tr>
          <tr className="border-b">
            <td className="py-2 px-2">Sentosa Island</td>
            <td className="py-2 px-2">04/11/2025</td>
            <td className="py-2 px-2">10:00 AM</td>
            <td className="py-2 px-2">$55</td>
          </tr>
          <tr>
            <td className="py-2 px-2 font-semibold">Total</td>
            <td colSpan="2" className="py-2 px-2"></td>
            <td className="py-2 px-2 font-semibold">$160</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);