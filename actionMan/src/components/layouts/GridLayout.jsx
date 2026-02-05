import React from "react";

const GridLayout = ({ children }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] grid-rows-[auto_auto] md:grid-rows-[3fr_1fr] gap-2.5 p-2.5">
      {children}
    </div>
  );
};

export default GridLayout;
