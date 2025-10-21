let fruits = ["apple", "banana"];
fruits.push("mango");     // adds to the end
fruits.unshift("orange"); // adds to the start
console.log(fruits); 

fruits.pop();   // removes last element
fruits.shift(); // removes first element
console.log(fruits); 

// Accessing elements
console.log(fruits[0]); 
console.log(fruits[1]); 

// slicing and splicing
let sliced = fruits.slice(0, 1); //Copies from startIndex up to but not including endIndex
let spliced = fruits.splice(1, 1, "pear"); //Remove 1 element starting at index 1 and insert "pear"
console.log(fruits);

//Iterating 
fruits.forEach((fruit) => console.log(fruit));

//filtering and finding
let numbers = [10, 25, 30, 45];
let filtered = numbers.filter(num => num > 20); //Returns a new array containing all elements that match the condition.
let found = numbers.find(num => num > 20);  //Stops searching after finding the first match.
console.log(filtered);
console.log(found);

// SORTING
fruits.push("grape", "kiwi");
console.log("Before sorting:", fruits);
fruits.sort(); // Sorts alphabetically
console.log("After sorting:", fruits);

// SEARCHING
let searchFruit = "pear";
let index = fruits.indexOf(searchFruit); // Returns the index of the first occurrence or -1 if not found
if(index !== -1){
    console.log(`${searchFruit} found at index ${index}`);
} else {
    console.log(`${searchFruit} not found`);
}

//  COMBINING ARRAYS
let moreFruits = ["papaya", "pineapple"];
let combined = fruits.concat(moreFruits);
console.log("Combined fruits array:", combined);
