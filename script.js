const display = document.getElementById('display');

function appendValue(value) {
  if (display.value === 'Error') {
    display.value = '';
  }
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    let expression = display.value.replace(/%/g, '/100');
    let result = new Function('return ' + expression)();

    if (!isFinite(result)) {
      display.value = 'Error';
    } else {
      display.value = Math.round(result * 10000000000) / 10000000000;
    }
  } catch (error) {
    display.value = 'Error';
  }
}
