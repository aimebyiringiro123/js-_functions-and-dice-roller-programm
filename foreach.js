//============================= FOR EACH =============================

//foreach = metjod used to iterate over the elements of an array and apply specified function 
//          (callback function) to each element in the array. 
//          it does not return a new array like map() method


//  syntax: array.forEach(callback){
//      // code to be executed for each element
//  });

//  element index array are provided as arguments to the callback function.

let numbers = [1, 2, 3, 4, 5];

numbers.forEach(power);
numbers.forEach(display);

function display(element){
    console.log(element);
}

function double(element, index, array){
    array[index] = element * 2;
}

function power (element, index, array){
    array[index] = Math.pow(element,3);
}


// example 2

let names = ["aime", "arson", "john", "doe"];

names.forEach(capitalize);
names.forEach(displayNames);

function uppercase(element, index, array){
    array[index] = element.toUpperCase();
}

function capitalize(element, index, array){
    array[index] = element.charAt(0).toUpperCase() + element.slice(1);
}

function displayNames(names){
    console.log(names);
}   



//===============================  .map() ===============================

//map() = method used to create a new array by applying a specified function to each element of the original array. 
//        it does not modify the original array but returns a new array with the transformed elements.

// map() = accepts a callback applies that function to each element of an array, then returns a new array with the results.

// syntax: newArray = array.map(callback){
//      // code to be executed for each element
// }



const num = [1, 2, 3, 4, 5];

const cubes = num.map(power3);

console.log(...cubes);

function power3(element){
    return Math.pow(element, 3);
}

//another example

const students = ["kalisa", "aime", "john", "moise"];

const capitalizedNames = students.map(capitalize);

const upperCaseNames = students.map(uppercase2);

console.log(...upperCaseNames);

console.log(...capitalizedNames);

function capitalize(element){
    return element.charAt(0).toUpperCase() + element.slice(1);
}


function uppercase2(element){
    return element.toUpperCase();
}



//exmple 3

const dates  = ["2023-01-01", "2023-02-14", "2023-03-17"];
const formattedDates = dates.map(formatDate);

console.log(...formattedDates);

function formatDate(element){
    const parts = element.split("-");
    return `${parts[1]}/${parts[2]}/${parts[0]}`;
}
