import React from "react";
import Container from "./Container";

const ActivityTable = () => (
  <Container>
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead>
        <tr className="bg-purple-600 text-white">
          <th className="px-3 py-2">City</th>
          <th className="px-3 py-2">Activity</th>
          <th className="px-3 py-2">Type</th>
          <th className="px-3 py-2">Time Required</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border px-3 py-2">Rio de Janeiro</td>
          <td className="border px-3 py-2">Sydney Harbour Cruise & Taronga Zoo</td>
          <td className="border px-3 py-2">Nature/Sightseeing</td>
          <td className="border px-3 py-2">2-3 Hours</td>
        </tr>
        <tr className="bg-gray-50">
          <td className="border px-3 py-2">Rio de Janeiro</td>
          <td className="border px-3 py-2">Sydney Harbour Cruise & Taronga Zoo</td>
          <td className="border px-3 py-2">Airlines Standard</td>
          <td className="border px-3 py-2">2-3 Hours</td>
        </tr>
      </tbody>
    </table>
  </Container>
);

export default ActivityTable;
