/*
 * Problem 5 :: Combining Arrays
 * =============================
 * 
 *   ## Instructions ##
 *      1. Create two arrays of your choice.
 *      2. Use the concat method to combine the two arrays into a new array.
 *      3. Print both the original arrays and the combined array using console.log().
 * 
*/

// Create two arrays of your choice.
let arr1, arr2;
arr1 = [1, 2, 3, 4, 5];
arr2 = [6, 7, 8, 9, 10];

// Use the concat method to combine the two arrays into a new array.
const new_array = arr1.concat(arr2);

// Print both the original arrays and the combined array using console.log().
console.log(arr1);
console.log(arr2);
console.log(new_array);