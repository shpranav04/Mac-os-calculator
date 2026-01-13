const display = document.getElementById('display');
let currentInput = '0';
let operator = null;
let previousInput = null;

function updateDisplay() {
    display.textContent = currentInput;
}

function handleClear() {
    currentInput = '0';
    operator = null;
    previousInput = null;
}

function handleBackspace() {
    if (currentInput.length <= 1 || (currentInput.length === 2 && currentInput.startsWith('-'))) {
        currentInput = '0';
        return;
    }
    currentInput = currentInput.slice(0, -1);
}

function handlePlusMinus() {
    currentInput = currentInput.startsWith('-') ? currentInput.slice(1) : `-${currentInput}`;
}

function handlePercent() {
    currentInput = (parseFloat(currentInput) / 100).toString();
}

function handleOperator(nextOperator) {
    if (operator !== null) calculate();
    operator = nextOperator;
    previousInput = currentInput;
    currentInput = '0';
}

function handleEquals() {
    if (operator !== null) calculate();
    operator = null;
    previousInput = null;
}

function handleDecimal() {
    if (!currentInput.includes('.')) currentInput += '.';
}

function handleDigit(digit) {
    if (currentInput === '0') {
        currentInput = digit;
    } else {
        currentInput += digit;
    }
}

document.querySelectorAll('.calc-button').forEach(button => {
    button.addEventListener('click', () => {
        const buttonId = button.id;

        switch (buttonId) {
            case 'clear':
                handleClear();
                break;
            case 'backspace':
                handleBackspace();
                break;
            case 'plus-minus':
                handlePlusMinus();
                break;
            case 'percentage':
                handlePercent();
                break;
            case 'divide':
            case 'multiply':
            case 'minus':
            case 'add':
                handleOperator(buttonId);
                break;
            case 'equals':
                handleEquals();
                break;
            case 'decimal':
                handleDecimal();
                break;
            default:
                handleDigit(button.textContent);
                break;
        }

        updateDisplay();
    });
});

function calculate() {
    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);
    if (Number.isNaN(prev) || Number.isNaN(curr)) return;

    switch (operator) {
        case 'add':
            currentInput = (prev + curr).toString();
            break;
        case 'minus':
            currentInput = (prev - curr).toString();
            break;
        case 'multiply':
            currentInput = (prev * curr).toString();
            break;
        case 'divide':
            currentInput = (prev / curr).toString();
            break;
    }
}

document.addEventListener('keydown', event => {
    const { key } = event;

    if (key >= '0' && key <= '9') {
        event.preventDefault();
        handleDigit(key);
        updateDisplay();
        return;
    }

    switch (key) {
        case '.':
            event.preventDefault();
            handleDecimal();
            break;
        case '+':
            event.preventDefault();
            handleOperator('add');
            break;
        case '-':
            event.preventDefault();
            handleOperator('minus');
            break;
        case '*':
            event.preventDefault();
            handleOperator('multiply');
            break;
        case '/':
            event.preventDefault();
            handleOperator('divide');
            break;
        case 'Enter':
        case '=':
            event.preventDefault();
            handleEquals();
            break;
        case 'Backspace':
            event.preventDefault();
            handleBackspace();
            break;
        case 'Escape':
            event.preventDefault();
            handleClear();
            break;
        case '%':
            event.preventDefault();
            handlePercent();
            break;
        case 'F9':
            event.preventDefault();
            handlePlusMinus();
            break;
        default:
            return;
    }

    updateDisplay();
});
