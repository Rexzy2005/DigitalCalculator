const displayInput = document.getElementById("displayInput");
const displayResult = document.getElementById("displayResult");

function appendToDisplay(input) {
  displayInput.value += input;
  displayResult.value = eval(displayInput.value);
}

function clearToDisplay() {
  displayInput.value = "";
  displayResult.value = "";
}

function deleteToDisplay() {
  displayInput.value = displayInput.value.slice(0, -1);
}

function addBrackets() {
  let open = (displayInput.value.match(/\(/g) || []).length;
  let close = (displayInput.value.match(/\)/g) || []).length;

  if (open > close) {
    displayInput.value += ")";
  } else {
    displayInput.value += "(";
  }
}

function calculate() {
  if (displayInput.value.trim() == "") {
    displayResult.value = "";
  } else {
    try {
      displayResult.value = eval(displayInput.value);
    } catch {
      displayResult.value = "error";
    }
  }
}
