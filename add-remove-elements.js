/*
 * Problem 2 :: Add or remove elements
 * ===================================
 * 
 *   ## Instructions ##
 *      1. Declare an array of 3 tourist destinations
 *      2. Add a new tourist destination to your tourist array
 *      3. Add two more to your array
 *      4. Remove the last tourist destination you have added
 *      5. display the final array as output 
 * 
*/

// Declare an array of 3 tourist destinations
const location = ["Sajek Vally", "CoxsBazar", "Saintmartin"];

// Add a new tourist destination to your tourist array
location.push("Bandarban");

// Add two more to your array

// adding two arrays
// const add = ["Kuakata", "Sundarban"];
// const new_location = location.concat(add);

// using push()
location.push("Kuakata", "Sundarban");

// using unshift()
// location.unshift("Kuakata", "Sundarban");

// Remove the last tourist destination you have added
location.pop(location.length-1);

// display the final array as output
console.log(location);