import React from "react";
import Container from "./Container";

const FlightSummary = () => (
  <Container>
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead>
        <tr className="bg-green-600 text-white">
          <th className="px-3 py-2">Flight Summary</th>
          <th className="px-3 py-2"></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border px-3 py-2">10 Jan’24</td>
          <td className="border px-3 py-2">Air India AX-123, Delhi → Singapore</td>
        </tr>
      </tbody>
    </table>
  </Container>
);

export default FlightSummary;
