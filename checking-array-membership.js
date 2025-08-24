/*
 * Problem 3. Checking Array Membership with ‘includes’
 * ====================================================
 * 
 *   ## Instructions ##
 *      1. Create an array of books containing different book.
 *      2. Use the includes method to check if the array contains a javascript book.
 *      3. Print a message to the console indicating whether the element is present in the array or not.
 * 
 * 
*/

// Create an array of books containing different book.
const books = ["The Pragmatic Programmer", "JavaScript", "Grokking Algorithms", "Clean Code", "You Don’t Know JS (Yet)", "Eloquent JavaScript"];

// Use the includes method to check if the array contains a javascript book.
for (const book of books) {
    if (book.includes("JavaScript") === true || book.includes("JS") === true) {
        // Print a message to the console indicating whether the element is present in the array or not.
        console.log(book, " is a JavaScript book");
    }
    else {
        // Print a message to the console indicating whether the element is present in the array or not.
        console.log(book, " is not JavaScript book");
    }
}
