const display = document.querySelector('.Calculator input');
const buttons = document.querySelectorAll('.Calculator button');

let currentValue = '0';
let previousValue = '';
let operation = null;
let shouldResetDisplay = false;

function updateDisplay() {
    display.value = currentValue;
}

function handleNumber(num) {
    if (shouldResetDisplay) {
        currentValue = num;
        shouldResetDisplay = false;
    } else {
        if(num === '.' && currentValue.includes('.')) return; // prevent multiple dots
        currentValue = currentValue === '0' ? num : currentValue + num;
    }
    updateDisplay();
}

function handleOperation(op) {
    if (operation !== null && !shouldResetDisplay) {
        calculate();
    }
    previousValue = currentValue;
    operation = op;
    shouldResetDisplay = true;
}

function calculate() {
    if (operation === null || shouldResetDisplay) return;

    let result;
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);

    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            result = current === 0 ? 'Error' : prev / current;
            break;
        case '%':
            result = prev % current;
            break;
        default:
            return;
    }

    currentValue = result.toString();
    operation = null;
    shouldResetDisplay = true;
    updateDisplay();
}

function clear() {
    currentValue = '0';
    previousValue = '';
    operation = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function deleteLast() {
    if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
    } else {
        currentValue = '0';
    }
    updateDisplay();
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const text = button.textContent;

        if (text === 'AC') {
            clear();
        } else if (text === 'DEL') {
            deleteLast();
        } else if (text === '=') {
            calculate();
        } else if (['+', '-', '*', '/', '%'].includes(text)) {
            handleOperation(text);
        } else {
            handleNumber(text);
        }
    });
});

updateDisplay();
