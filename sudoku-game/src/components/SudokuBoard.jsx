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
    if (value < 0 || value > 6) {
      return;
    }
    const newBoard = board.map((row) => [...row]);
    newBoard[rowIndex][colIndex] = value;
    setBoard(newBoard);
    console.log(
      `Cell changed at row ${rowIndex} column ${colIndex} to value ${value}`,
    );
  };

  const isValidMove = (rowIndex, colIndex, value) => {
    const row = board[rowIndex];
    const duplicateInRow = row.some((cell, index) => {
      return index !== colIndex && cell === value;
    });

    const duplicateInCol = board.some((row, index) => {
      return index !== rowIndex && row[colIndex] === value;
    }); 
    return !duplicateInRow && !duplicateInCol;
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
                onCellChange={handleCellChange}
                onValidMove={isValidMove}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SudokuBoard;
