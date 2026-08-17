import "./App.css";
import SudokuBoard from "./components/SudokuBoard";

function App() {
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <SudokuBoard />
      </div>
    </>
  );
}

export default App;
