import React from "react";
import "./index.css"

function App() {
const [a, setA] = React.useState(0);
const [b, setB] = React.useState(0);
const [result, setResult] = React.useState(0);  
const [error, setError] = React.useState(false);

function onA(event) {
  setA(event.target.value);
}
function onB(event){
  setB(event.target.value);
} 
function onCompute(){
  const numA = Number(a);
  const numB =Number(b);

  if(a==="" || b===""|| isNaN(numA) || isNaN(numB)){
    setError(true);
    setResult("A and B shall be numbers!");
  } else{
    setError(false);
    setResult(numA + numB);
  }
  }
  


  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input disabled value={result} className={error ? "error" : ""} />
      
      <button onClick={onCompute}>Compute</button>
    </main>
  );
} 

export default App;
