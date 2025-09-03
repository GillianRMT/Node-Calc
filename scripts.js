const rs = require("readline-sync");

function getOperation() {
  let operation = rs.question("What operation would you like to perform? ");

  if (
    operation != "/" &&
    operation != "*" &&
    operation != "-" &&
    operation != "+"
  ) {
    return console.log("That is not a valid operation"), getOperation();
  }

  let firstNum = rs.questionInt("Please enter the first number: ");

  let secNum = rs.questionInt("Please enter the second number: ");

  function mathOp() {
    if (operation === "/") {
      return firstNum / secNum;
    } else if (operation === "*") {
      return firstNum * secNum;
    } else if (operation === "-") {
      return firstNum - secNum;
    } else {
      return firstNum + secNum;
    }
  }

  console.log("The result is ", mathOp());
}

getOperation();
