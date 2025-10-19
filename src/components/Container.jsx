import React from "react";

const Container = ({ children }) => (
  <div className="w-full bg-pink-100 p-4 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
    {children}
  </div>
);

export default Container;
