import React from "react";

const GridLayoutLeft = ({ children }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] md:grid-rows-[auto_auto] gap-2.5 p-2.5">
      {children}
    </div>
  );
};

export default GridLayoutLeft;