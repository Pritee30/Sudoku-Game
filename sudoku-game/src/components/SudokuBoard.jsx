import React, { useState } from "react";
import SudokuCell from "./SudokuCell";

const SudokuBoard = () => {
  const [board, setBoard] = useState([
    [5, 3, 0, 0, 7, 0],
    [6, 0, 0, 1, 9, 5],
    [0, 9, 8, 0, 0, 0],
    [8, 0, 0, 0, 6, 0],
    [0, 0, 0, 8, 0, 3],
    [0, 0, 0, 0, 5, 0],
  ]);

  // const handleCellClick = (rowIndex, colIndex) => {
  //   // const newBoard = board.map((row) => [...row]);
  //   // newBoard[rowIndex][colIndex] = 5; // Example value to set when a cell is clicked
  //   // setBoard(newBoard);
  // };

  const handleCellChange = (rowIndex, colIndex, value) => {
    const newBoard = board.map((row) => [...row]);
    newBoard[rowIndex][colIndex] = value;
    setBoard(newBoard);
    console.log(`Cell changed at row ${rowIndex}, column ${colIndex} to value ${value}`,);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="grid grid-cols-6 p-3 bg-slate-800 rounded-lg shadow-zinc-800 shadow-lg">
        {board.map((row, rowIndex) => (
          <div key={rowIndex} className="contents">
            {row.map((value, colIndex) => (
              <SudokuCell
                key={`${rowIndex}-${colIndex}`}
                value={value}
                rowIndex={rowIndex}
                colIndex={colIndex}
                handleCellClick={handleCellClick}
                onCellChange={handleCellChange}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SudokuBoard;
