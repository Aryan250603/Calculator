class Calculator {
    constructor(displayTextElement) {
        this.displayTextElement = displayTextElement;
        this.clear();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.overwrite = false; // Flag to overwrite result on next input
    }

    delete() {
        // Standard calc usually doesn't have a backspace, but swipe. 
        // We'll map clear to it for now if needed, or simple reset.
        // However, for this UI, AC switches to C. Let's keep it simple first.
        this.currentOperand = '0';
    }

    appendNumber(number) {
        if (this.currentOperand.length > 9) return; // Limit length for UI
        if (number === '.' && this.currentOperand.includes('.')) return;

        if (this.overwrite) {
            this.currentOperand = number.toString();
            this.overwrite = false;
            return;
        }

        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else {
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.overwrite = true;
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '−': // using proper minus character
                computation = prev - current;
                break;
            case '×': // proper times character
                computation = prev * current;
                break;
            case '÷': // proper divide character
                computation = prev / current;
                break;
            default:
                return;
        }
        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = '';
        this.overwrite = true;
    }

    toggleSign() {
        if (this.currentOperand === '0') return;
        this.currentOperand = (parseFloat(this.currentOperand) * -1).toString();
    }

    percentage() {
        this.currentOperand = (parseFloat(this.currentOperand) / 100).toString();
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.displayTextElement.innerText = this.getDisplayNumber(this.currentOperand);
    }
}

const displayTextElement = document.getElementById('display-text');
const calculator = new Calculator(displayTextElement);

// Button Event Listeners
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const action = button.dataset.action;
        const value = button.innerText;

        if (button.classList.contains('number')) {
            calculator.appendNumber(value);
        } else if (action === 'all-clear') {
            calculator.clear();
        } else if (action === 'sign') {
            calculator.toggleSign();
        } else if (action === 'percent') {
            calculator.percentage();
        } else if (['divide', 'multiply', 'subtract', 'add'].includes(action)) {
            calculator.chooseOperation(value);
        } else if (action === 'calculate') {
            calculator.compute();
        }
        calculator.updateDisplay();
    });
});
