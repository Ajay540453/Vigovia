import { CreditCard } from "lucide-react";

export const PaymentPlan = () => (
  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
    <div className="flex items-center gap-3 mb-4">
      <CreditCard className="w-6 h-6 text-purple-600" />
      <h3 className="text-2xl font-bold text-gray-800">Payment Plan</h3>
    </div>
    <div className="space-y-2">
      <div className="flex justify-between pb-2 border-b">
        <span className="text-gray-600">Flight</span>
        <span className="font-semibold">$1,200</span>
      </div>
      <div className="flex justify-between pb-2 border-b">
        <span className="text-gray-600">Hotel</span>
        <span className="font-semibold">$2,400</span>
      </div>
      <div className="flex justify-between pb-2 border-b">
        <span className="text-gray-600">Activities</span>
        <span className="font-semibold">$160</span>
      </div>
      <div className="flex justify-between pt-2 text-lg font-bold text-blue-600">
        <span>Total</span>
        <span>$3,760</span>
      </div>
    </div>
  </div>
);