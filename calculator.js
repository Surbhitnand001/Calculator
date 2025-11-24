// Calculator class - organizes all calculator functionality
class Calculator {
    // Constructor - runs when new Calculator is created
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;  // Reference to previous display element
        this.currentOperandElement = currentOperandElement;    // Reference to current display element
        this.clear();  // Initialize calculator to default state
    }

    // Clear - resets everything to default
    clear() {
        this.currentOperand = '0';        // Current number on screen
        this.previousOperand = '';        // Previous number (before operation)
        this.operation = undefined;       // No operation selected
        this.updateDisplay();             // Refresh screen
    }

    // Delete - removes last digit
    delete() {
        if (this.currentOperand === '0') return;  // Can't delete from 0
        this.currentOperand = this.currentOperand.toString().slice(0, -1);  // Remove last character
        if (this.currentOperand === '') this.currentOperand = '0';  // If empty, show 0
        this.updateDisplay();
    }

    // Append Number - adds digit to current number
    appendNumber(number) {
        // Prevent multiple decimal points
        if (number === '.' && this.currentOperand.includes('.')) return;
        
        // Replace leading 0 with first digit (unless it's a decimal point)
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else {
            // Add digit to end of current number
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }
        this.updateDisplay();
    }

    // Choose Operation - selects +, -, ×, ÷, ^
    chooseOperation(operation) {
        if (this.currentOperand === '') return;  // Need a number first
        
        // If there's already a previous calculation, compute it first
        if (this.previousOperand !== '') {
            this.compute();
        }
        
        this.operation = operation;              // Store the operation
        this.previousOperand = this.currentOperand;  // Move current to previous
        this.currentOperand = '0';               // Reset current for new number
        this.updateDisplay();
    }

    // Compute - performs the actual calculation
    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);  // Convert string to number
        const current = parseFloat(this.currentOperand);
        
        // If either number is invalid, stop
        if (isNaN(prev) || isNaN(current)) return;

        // Perform calculation based on operation
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert('Cannot divide by zero!');
                    return;
                }
                computation = prev / current;
                break;
            case '^':
                computation = Math.pow(prev, current);  // Power function
                break;
            default:
                return;
        }

        // Store result and clear operation
        this.currentOperand = computation.toString();
        this.operation = undefined;
        this.previousOperand = '';
        this.updateDisplay();
    }

    // Square Root - calculates √ of current number
    squareRoot() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;  // Invalid number
        
        if (current < 0) {
            alert('Cannot calculate square root of negative number!');
            return;
        }
        
        this.currentOperand = Math.sqrt(current).toString();  // Calculate √
        this.updateDisplay();
    }

    // Update Display - refreshes the screen with current values
    updateDisplay() {
        // Show current number
        this.currentOperandElement.textContent = this.currentOperand;
        
        // Show previous number with operation (e.g., "5 +")
        if (this.operation != null) {
            this.previousOperandElement.textContent = 
                `${this.previousOperand} ${this.operation}`;
        } else {
            this.previousOperandElement.textContent = '';  // Clear if no operation
        }
    }
}

// Initialize calculator when page loads
const previousOperandElement = document.getElementById('previousOperand');  // Get display elements
const currentOperandElement = document.getElementById('currentOperand');
const calculator = new Calculator(previousOperandElement, currentOperandElement);  // Create calculator instance
