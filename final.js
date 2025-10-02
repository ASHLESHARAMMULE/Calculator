let btns = document.querySelectorAll(".no");
let ops = document.querySelectorAll(".op");
let outputdiv = document.querySelector(".outputdiv");

let currentNumber = "";
let nextNumber = "";
let operator = "";

// number buttons
for (let btn of btns) {
  btn.addEventListener("click", () => {

    if (operator === "") {
      currentNumber += btn.innerText;
      outputdiv.innerText = currentNumber;
    } else {
      nextNumber += btn.innerText;
      outputdiv.innerText = currentNumber + " " + operator + " " + nextNumber;
    }
  });
}

// operator buttons
for (let op of ops) {
  op.addEventListener("click", () => {
    let output = op.innerText;

    if (output === "=") {
      if (currentNumber !== "" && nextNumber !== "" && operator !== "") {
        let result = calculate(
          parseFloat(currentNumber),
          operator,
          parseFloat(nextNumber)
        );
        outputdiv.innerText = result;
        currentNumber = result.toString();
        operator = "";
        nextNumber = "";
      }
    } else {
      if (currentNumber !== "" && nextNumber === "") {
        // first operator
        operator = output;
        outputdiv.innerText = currentNumber + " " + operator;
      } else if (currentNumber !== "" && nextNumber !== "") {
        // chain calculation: do the previous first
        let result = calculate(
          parseFloat(currentNumber),
          operator,
          parseFloat(nextNumber)
        );

        currentNumber = result.toString();
        operator = output;
        nextNumber = "";
        outputdiv.innerText = currentNumber + " " + operator;
      }
    }
  });
}

// AC (all clear)
let ac = document.querySelector(".AC");
ac.addEventListener("click", () => {
  currentNumber = "";
  nextNumber = "";
  operator = "";
  outputdiv.innerText = "";
});
let X = document.querySelector(".XX");
X.addEventListener("click", () => {
  // outputdiv.=outputdiv.slice(0,outputdiv.length()-2);
  // let currentText = outputdiv.innerText;
  // outputdiv.innerText = currentText.slice(0, -1);
  if (operator === "") {
    // Remove last digit from currentNumber
    currentNumber = currentNumber.slice(0, -1);
    outputdiv.innerText = currentNumber;
  } else {
    if (nextNumber != "") {
      // Remove last digit from nextNumber
      nextNumber = nextNumber.slice(0, -1);
      outputdiv.innerText = currentNumber + " " + operator + " " + nextNumber;
    } else {
      //Remove the Operator
      operator = "";
      outputdiv.innerText = currentNumber;
    }

  }
});
let dot = document.querySelector(".dot");
dot.addEventListener("click", () => {
  // if(operator==""){
  //     if(currentNumber!=""){
  //         currentNumber+=".";
  //         outputdiv.innerText=currentNumber;
  //     }else{
  //         currentNumber+="0."
  //         outputdiv.innerText=currentNumber;
  //     }
  // }else{
  //     if(nextNumber!="" && currentNumber!=""){
  //         nextNumber+=".";
  //         outputdiv.innerText=currentNumber+operator+nextNumber;
  //     }
  //     else if(currentNumber!=""&& nextNumber==""){
  //         nextNumber+="0.";
  //         outputdiv.innerText=currentNumber+operator+".";
  //     }
  // }
  if (operator === "") {
    // Dot for the first number
    if (!currentNumber.includes(".")) {
      currentNumber = currentNumber === "" ? "0." : currentNumber + ".";
      outputdiv.innerText = currentNumber;
    }
  } else {
    // Dot for the second number
    if (!nextNumber.includes(".")) {
      nextNumber = nextNumber === "" ? "0." : nextNumber + ".";
      outputdiv.innerText = currentNumber + " " + operator + " " + nextNumber;
    }
  }

});
let reloadBtn=document.querySelector(".reload");


reloadBtn.addEventListener("click", () => {
  window.location.reload();
});



// calculation logic
function calculate(a, op, b) {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b !== 0 ? a / b : "Error";
    case "%":
      return a % b;
    default:
      return b;
  }
}
