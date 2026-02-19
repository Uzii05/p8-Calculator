const display = document.getElementById("display");

function append(val) {
  display.value += val;
}

function clearDisplay() {
  display.value = "";
}

function del() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

function func(type) {
  let x = parseFloat(display.value);
  if (isNaN(x)) return;

  switch (type) {
    case "sqrt":
      display.value = Math.sqrt(x);
      break;
    case "pow":
      display.value = Math.pow(x, 2);
      break;
    case "log":
      display.value = Math.log10(x);
      break;
    case "ln":
      display.value = Math.log(x);
      break;
    case "sin":
      display.value = Math.sin(x * Math.PI / 180);
      break;
    case "cos":
      display.value = Math.cos(x * Math.PI / 180);
      break;
    case "tan":
      display.value = Math.tan(x * Math.PI / 180);
      break;
    case "fact":
      display.value = factorial(x);
      break;
  }
}

function factorial(n) {
  if (n < 0) return "Error";
  let res = 1;
  for (let i = 1; i <= n; i++) res *= i;
  return res;
}  