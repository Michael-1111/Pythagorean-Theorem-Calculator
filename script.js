const numberInput = document.getElementById("numberInput");
const numberInput2 = document.getElementById("numberInput2");
const check = document.getElementById("check");
const run = document.getElementById("run");

function negativeChecker(numberInput, numberInput2) {
  if (numberInput < 0 || numberInput2 < 0) {
    return true;
  } else {
    return false;
  }
}
run.onclick = function () {
  let firstValue = numberInput.value;
  let secondValue = numberInput2.value;
  console.log(firstValue, secondValue);

  let negativeValue = negativeChecker(firstValue, secondValue);

  if (negativeValue == true) {
    console.log("Only use positive numbers.");
    output.innerHTML = "Only use positive numbers.";
  } else {
    if (check.checked == true) {
      let hypotenuse = firstValue * firstValue + secondValue * secondValue;

      let squareroot = Math.sqrt(hypotenuse);

      console.log("The hypotenuse equals " + squareroot);

      output.innerHTML = "The hypotenuse equals " + squareroot.toFixed(2);
    } else {
      if (firstValue < secondValue) {
        output.innerHTML = "Input the highest number first.";
      } else {
        let otherSide = firstValue * firstValue - secondValue * secondValue;
        let squareroot = Math.sqrt(otherSide);

        console.log("The side equals " + Math.sqrt(otherSide));
        output.innerHTML = "The side equals " + squareroot.toFixed(2);
      }
    }
  }
};