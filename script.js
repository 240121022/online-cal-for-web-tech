const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');
let currentInput = '0';
let resultDisplayed = false;

function updateDisplay() {
  display.textContent = currentInput;
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const btnValue = button.textContent;

    if (button.classList.contains('clear')) {
      currentInput = '0';
      resultDisplayed = false;
      updateDisplay();
      return;
    }

    if (button.classList.contains('equal')) {
      try {
        const evalResult = eval(currentInput);
        currentInput = String(evalResult);
        updateDisplay();
        resultDisplayed = true;
      } catch (e) {
        currentInput = 'Ошибка';
        updateDisplay();
        currentInput = '0';
      }
      return;
    }

    if (resultDisplayed) {
      if ('0123456789.'.includes(btnValue)) {
        currentInput = btnValue;
      } else {
        currentInput += btnValue;
      }
      resultDisplayed = false;
      updateDisplay();
      return;
    }

    if (currentInput === '0' && '0123456789.'.includes(btnValue)) {
      currentInput = btnValue;
    } else {
      currentInput += btnValue;
    }

    updateDisplay();
  });
});
