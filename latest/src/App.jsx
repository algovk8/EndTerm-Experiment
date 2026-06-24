import React from "react";

function App() {

  function checkArmstrong() {
    let num = document.getElementById("num").value;
    let temp = num;
    let sum = 0;

    while (temp > 0) {
      let digit = temp % 10;
      sum = sum + digit * digit * digit;
      temp = parseInt(temp / 10);
    }

    if (sum == num) {
      alert(num + " is an Armstrong Number");
    } else {
      alert(num + " is not an Armstrong Number");
    }
  }

  return (
    <div>
      <h2>Armstrong Number Checker</h2>

      Enter Number:
      <input type="number" id="num" />

      <br /><br />

      <button onClick={checkArmstrong}>Check</button>
    </div>
  );
}

export default App;