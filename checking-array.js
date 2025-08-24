/*
 * Problem 4. Checking if it's an Array
 * ====================================
 * 
 *   ## Instructions ##
 *      1. Create different variables, each containing either an array or a non-array value. / Create a nested array
 *      2. Now use isArray to check if each variable is an array.
 *      3. Print a message to the console indicating whether each variable is an array or not.
 * 
 * 
*/

// Create a nested array
const check_array = [
    [1, 2, 3, 4, 5, 6],
    {name: "Tamanna", age: 26},
    "Tamanna Rubaiyat",
    [40, 50],
    100,
    ["rafi", "tonny", "fariha"],
    {name: "rafi", age: 29}
]

// Now use isArray to check if each variable is an array.
for (const array of check_array) {
    if (Array.isArray(array) === true) {
        // Print a message to the console indicating whether each element is an array or not.
        console.log(array, " is an Array");
    }
    else {
        // Print a message to the console indicating whether each element is an array or not.
        console.log(array, " is not an Array");
    }
}