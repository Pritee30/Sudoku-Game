import React from "react";

const SudokuCell = ({ value, rowIndex, colIndex, onCellChange }) => {
  return (
    <>
      <input
        type="text"
        value={value === 0 ? "" : value}
        onChange={(e) => {
          onCellChange(rowIndex, colIndex, Number(e.target.value));
        }}
        className="w-full aspect-square border border-gray-400 text-white  text-center text-lg font-semibold hover:bg-gray-700 transition-colors duration-300 cursor-pointer"
      />
    </>
  );
};

export default SudokuCell;

// <button
//   className=" w-full aspect-square border border-gray-200 text-white flex items-center justify-center
//               text-lg font-semibold  hover:bg-gray-700 transition-colors duration-300 cursor-pointer"
//   onClick={() => {
//     handleCellClick(rowIndex, colIndex);
//   }}
//   onChange={(e) => onCellChange(rowIndex, colIndex, e.target.value)}
// >
//   {value === 0 ? "" : value}
// </button>
