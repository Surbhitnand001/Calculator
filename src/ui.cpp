#include "ui.h"
#include <iostream>
#include <limits>

using namespace std;

void UI::clearScreen() {
    system("cls");
}

void UI::displayMenu() {
    cout << "\n======== CALCULATOR ========\n";
    cout << "1. Addition (+)\n";
    cout << "2. Subtraction (-)\n";
    cout << "3. Multiplication (*)\n";
    cout << "4. Division (/)\n";
    cout << "5. Power (^)\n";
    cout << "6. Square Root (√)\n";
    cout << "0. Exit\n";
    cout << "============================\n";
    cout << "Enter your choice: ";
}

void UI::run() {
    int choice;
    double num1, num2, result;
    
    while (true) {
        displayMenu();
        cin >> choice;
        
        if (cin.fail()) {
            cin.clear();
            cin.ignore(numeric_limits<streamsize>::max(), '\n');
            cout << "Invalid input! Please enter a number.\n";
            system("pause");
            continue;
        }
        
        if (choice == 0) {
            cout << "\nThank you for using Calculator!\n";
            break;
        }
        
        if (choice >= 1 && choice <= 6) {
            if (choice == 6) {
                cout << "Enter number: ";
                cin >> num1;
                
                try {
                    result = calc.squareRoot(num1);
                    cout << "\nResult: √" << num1 << " = " << result << endl;
                } catch (const exception& e) {
                    cout << "\nError: " << e.what() << endl;
                }
            } else {
                cout << "Enter first number: ";
                cin >> num1;
                cout << "Enter second number: ";
                cin >> num2;
                
                try {
                    switch (choice) {
                        case 1:
                            result = calc.add(num1, num2);
                            cout << "\nResult: " << num1 << " + " << num2 << " = " << result << endl;
                            break;
                        case 2:
                            result = calc.subtract(num1, num2);
                            cout << "\nResult: " << num1 << " - " << num2 << " = " << result << endl;
                            break;
                        case 3:
                            result = calc.multiply(num1, num2);
                            cout << "\nResult: " << num1 << " * " << num2 << " = " << result << endl;
                            break;
                        case 4:
                            result = calc.divide(num1, num2);
                            cout << "\nResult: " << num1 << " / " << num2 << " = " << result << endl;
                            break;
                        case 5:
                            result = calc.power(num1, num2);
                            cout << "\nResult: " << num1 << " ^ " << num2 << " = " << result << endl;
                            break;
                    }
                } catch (const exception& e) {
                    cout << "\nError: " << e.what() << endl;
                }
            }
        } else {
            cout << "\nInvalid choice! Please select 0-6.\n";
        }
        
        cout << endl;
        system("pause");
    }
}
