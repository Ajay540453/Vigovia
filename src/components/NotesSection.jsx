import React from "react";

const NotesSection = () => {
  return (
    <div className="section">
      <h2 className="text-xl mb-3 font-semibold">Important Notes</h2>
      <ul className="list-disc ml-5 text-sm">
        <li>Airlines Standard Policy: In case of visa rejection, non-refundable fees cannot be reimbursed.</li>
        <li>Flight/Hotel Cancellation: Same as above.</li>
        <li>Trip Insurance: Same as above.</li>
        <li>Hotel Check-In & Check Out: Same as above.</li>
        <li>Visa Rejection: Same as above.</li>
      </ul>
      <h3 className="text-lg font-semibold mt-3">Scope of Service</h3>
      <ul className="list-disc ml-5 text-sm">
        <li>Flight tickets and hotel vouchers delivered 3 days post full payment.</li>
        <li>Web Check-In: Boarding pass via Email/WhatsApp</li>
        <li>Chat support response time: 4 hours</li>
        <li>Trip support response time: 5 minutes</li>
        <li>Cancellation support provided</li>
      </ul>
    </div>
  );
};

export default NotesSection;
