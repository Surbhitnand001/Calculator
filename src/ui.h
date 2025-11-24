#ifndef UI_H
#define UI_H

#include "calculator.h"

class UI {
private:
    Calculator calc;
    
public:
    void displayMenu();
    void run();
    void clearScreen();
};

#endif
