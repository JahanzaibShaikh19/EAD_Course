import React from "react";

const ColorList = () => {
  const colors = [
    "red",
    "blue",
    "green",
    "orange",
    "purple",
    "pink",
    "brown",
    "black",
    "gray",
    "yellow"
  ];

  return (
    <div>
      <h2>Color List</h2>
      <ul>
        {colors.map((color, index) => (
          <li key={index} style={{ color: color, fontSize: "20px" }}>
            {color}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ColorList;
