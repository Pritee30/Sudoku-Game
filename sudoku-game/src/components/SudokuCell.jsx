import React, { useState } from "react";

const SudokuCell = ({
  value,
  rowIndex,
  colIndex,
  onCellChange,
  onValidMove,
}) => {
  const [isValid, setIsValid] = useState(false);

  const handleChange = (e) => {

    const inputValue = e.target.value;  // checking the input value if it is empty or not
    if (inputValue === "") {
      onCellChange(rowIndex, colIndex, 0);
      return;
    }
    const newValue = Number(inputValue);  // converting the input value to a number

    const valid = onValidMove(rowIndex, colIndex, newValue); // checking if the move is valid or not

    setIsValid(!valid);  // setting the isValid state to true if the move is invalid, false otherwise

    onCellChange(rowIndex, colIndex, newValue);  // calling the onCellChange function to update the board state
  };
   
  return (
    <>
      <input
        type="text"
        value={value === 0 ? "" : value}
        onChange={handleChange}
        className={`w-full aspect-square border border-gray-400 text-white  text-center text-lg font-semibold ${isValid ? "bg-red-400" : "hover:bg-gray-700"} transition-colors duration-300 cursor-pointer`}
      />
    </>
  );
};

export default SudokuCell;
