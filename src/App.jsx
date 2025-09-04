import { useState } from "react";

function App() {
  const [initial, setInitial] = useState("");
  const [boxes, setBoxes] = useState([0, 0, 0, 0]); // A, B, C, D

  // Initialize boxes with user value
  const initializeBoxes = () => {
    const val = parseInt(initial, 10);
    if (isNaN(val) || val <= 0) {
      alert("❌ Enter a valid positive number");
      return;
    }
    setBoxes([val, val * 2, val * 4, val * 8]);
  };

  // Choice 1: double each box
  const choice1 = () => {
    setBoxes(boxes.map((b) => b * 2));
  };

  // Choice 2: consecutive boxes are made empty and push to last box
  const choice2 = () => {
    let newBoxes = [...boxes];
    let moved = 0;
    for (let i = 0; i < newBoxes.length - 1; i++) {
      moved += newBoxes[i];
      newBoxes[i] = 0;
    }
    newBoxes[newBoxes.length - 1] += moved;
    setBoxes(newBoxes);
  };

  // Choice 3: odd → even
  const choice3 = () => {
    let newBoxes = [...boxes];
    for (let i = 0; i < newBoxes.length; i += 2) {
      newBoxes[i + 1] += newBoxes[i]; // move odd → even
      newBoxes[i] = 0;
    }
    setBoxes(newBoxes);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(to right, #00c6ff, #0072ff)",
        color: "white",
        fontFamily: "Arial, sans-serif",
        padding: "20px",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>🎮 Box Ball Game</h1>

      {/* Input for initial value */}
      <input
        type="number"
        value={initial}
        onChange={(e) => setInitial(e.target.value)}
        placeholder="Enter initial number of balls"
        style={{
          padding: "10px",
          borderRadius: "8px",
          border: "none",
          marginBottom: "10px",
          textAlign: "center",
          width: "250px",
        }}
      />
      <button
        onClick={initializeBoxes}
        style={buttonStyle}
      >
        Initialize Boxes
      </button>

      {/* Game buttons */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={choice1} style={buttonStyle}>Choice 1️⃣ (Double)</button>
        <button onClick={choice2} style={buttonStyle}>Choice 2️⃣ (Shift)</button>
        <button onClick={choice3} style={buttonStyle}>Choice 3️⃣ (Odd → Even)</button>
      </div>

      {/* Display Boxes */}
      <div
        style={{
          marginTop: "30px",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
        }}
      >
        <Box label="A" color="violet" balls={boxes[0]} />
        <Box label="B" color="orange" balls={boxes[1]} />
        <Box label="C" color="green" balls={boxes[2]} />
        <Box label="D" color="white" balls={boxes[3]} />
      </div>
    </div>
  );
}

// Reusable Box component
function Box({ label, color, balls }) {
  return (
    <div
      style={{
        backgroundColor: color,
        padding: "20px",
        borderRadius: "12px",
        textAlign: "center",
        color: color === "white" ? "black" : "white",
        boxShadow: "0px 4px 8px rgba(0,0,0,0.3)",
      }}
    >
      <h2>Box {label}</h2>
      <p style={{ fontSize: "20px", fontWeight: "bold" }}>{balls} balls</p>
    </div>
  );
}

const buttonStyle = {
  padding: "10px 20px",
  margin: "5px",
  border: "none",
  borderRadius: "8px",
  backgroundColor: "#ff9800",
  color: "white",
  cursor: "pointer",
  fontSize: "14px",
};

export default App;
