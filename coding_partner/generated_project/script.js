class Calculator {
    constructor(displayElement) {
        this.displayElement = displayElement;
        this.currentInput = '';
        this.previousValue = null;
        this.operator = null;
        this.result = null;
    }

    clearEntry() {
        this.currentInput = '';
        this.updateDisplay();
    }

    allClear() {
        this.currentInput = '';
        this.previousValue = null;
        this.operator = null;
        this.result = null;
        this.updateDisplay();
    }

    appendDigit(digit) {
        if (digit === '.' && this.currentInput.includes('.')) return;
        this.currentInput += digit;
        this.updateDisplay();
    }

    toggleSign() {
        if (this.currentInput.startsWith('-')) {
            this.currentInput = this.currentInput.substring(1);
        } else {
            this.currentInput = '-' + this.currentInput;
        }
        this.updateDisplay();
    }

    setOperator(op) {
        if (this.previousValue !== null && this.operator !== null) {
            this.calculate();
        }

        this.previousValue = parseFloat(this.currentInput);
        this.operator = op;
        this.currentInput = '';
        this.updateDisplay();
    }

    calculate() {
        if (this.operator && this.previousValue !== null && this.currentInput) {
            const currentValue = parseFloat(this.currentInput);
            switch (this.operator) {
                case '+':
                    this.result = this.previousValue + currentValue;
                    break;
                case '−':
                    this.result = this.previousValue - currentValue;
                    break;
                case '×':
                    this.result = this.previousValue * currentValue;
                    break;
                case '÷':
                    if (currentValue === 0) {
                        this.showError('Cannot divide by zero');
                        return;
                    }
                    this.result = this.previousValue / currentValue;
                    break;
                default:
                    return;
            }
            this.previousValue = this.result;
            this.operator = null;
            this.currentInput = '';
            this.updateDisplay();
        }
    }

    updateDisplay() {
        this.displayElement.textContent = this.currentInput || this.result || '0';
        this.displayElement.classList.remove('error');
    }

    showError(message) {
        this.displayElement.textContent = message;
        this.displayElement.classList.add('error');
        setTimeout(() => {
            this.updateDisplay();
        }, 2000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const calculator = new Calculator(display);
    const buttons = document.querySelectorAll('button[data-action]');

    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const action = e.target.dataset.action;
            const value = e.target.textContent;

            switch (action) {
                case 'digit':
                case 'decimal':
                    calculator.appendDigit(value);
                    break;
                case 'operator':
                    calculator.setOperator(value);
                    break;
                case 'clear':
                    calculator.clearEntry();
                    break;
                case 'all-clear':
                    calculator.allClear();
                    break;
                case 'toggle-sign':
                    calculator.toggleSign();
                    break;
                case 'equals':
                    calculator.calculate();
                    break;
                default:
                    break;
            }
        });
    });

    window.addEventListener('keydown', (e) => {
        const keyMap = {
            '0': '0',
            '1': '1',
            '2': '2',
            '3': '3',
            '4': '4',
            '5': '5',
            '6': '6',
            '7': '7',
            '8': '8',
            '9': '9',
            '.': '.',
            '+': '+',
            '-': '−',
            '*': '×',
            '/': '÷',
            'Enter': 'equals',
            'Escape': 'all-clear'
        };
        if (keyMap[e.key] !== undefined) {
            const action = isNaN(e.key) ? 'operator' : 'digit';
            calculator.appendDigit(keyMap[e.key]);
            e.preventDefault();
        }
    });
});
