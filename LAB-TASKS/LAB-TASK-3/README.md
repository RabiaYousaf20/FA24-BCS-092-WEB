# Lab 3 — DOM and Event Handling Drills

## Introduction

This lab focuses on practicing JavaScript DOM manipulation and event handling through three small interactive exercises. Each exercise demonstrates how JavaScript responds to user actions and dynamically updates webpage content without reloading the page.


### Task 1: Quantity Stepper

**File:** `quantity-stepper.html`

Implemented a quantity stepper using JavaScript DOM manipulation and event listeners.

Features:
- Displays an initial quantity of 1.
- The (+) button increases the quantity.
- The (-) button decreases the quantity.
- Quantity cannot go below 1.
- Uses the `click` event and `textContent` to update the displayed value.

### Task 2: Live Product Search

**File:** `product-search.html`

Implemented a live search functionality using a hardcoded array of 10 product names.

Features:
- Displays all 10 products initially.
- Filters products while the user types.
- Searches without reloading the webpage.
- Uses `filter()`, `includes()`, and `toLowerCase()`.
- Displays "No products found!" when no matching product exists.

### Task 3: Email Validation

**File:** `email-validation.html`

Implemented real-time email validation using JavaScript regular expressions.

Features:
- Accepts email input from the user.
- Validates email format using a regular expression.
- Displays a green success message for valid email formats.
- Displays a red error message for invalid email formats.
- Clears the validation message when the input field is empty.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- DOM Manipulation
- Event Handling
- Regular Expressions

## JavaScript Concepts Practiced

1. `document.getElementById()`
2. `addEventListener()`
3. `textContent`
4. `innerHTML`
5. `document.createElement()`
6. `appendChild()`
7. `filter()`
8. `includes()`
9. `toLowerCase()`
10. Regular Expression (`RegExp.test()`)

## How to Run

1. Open the `lab-3` folder.
2. Open any HTML file.
3. Run it in a web browser such as Google Chrome.
4. Interact with the buttons and input fields to test the functionality.

## Conclusion

All three exercises demonstrate practical applications of JavaScript DOM manipulation and event handling. These exercises helped develop an understanding of how JavaScript interacts with HTML elements, handles user input, and dynamically updates webpage content.