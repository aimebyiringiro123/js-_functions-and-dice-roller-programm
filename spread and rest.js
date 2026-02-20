// spread operator = ... allow an iterable such as an array or string to be expanded in places where zero or more arguments 
//                       (for function calls) or elements (for array literals) are expected, or an object expression to be 
//                        expanded in places where zero or more key-value pairs (for object literals) are expected


let numbers = [2,5,1,6,0,8];

let maximum = Math.max(numbers);

console.log(maximum); // NaN

// to fix this we can use the spread operator

let minimum = Math.min(...numbers);

console.log(minimum); 

let username = "aime arson";
let letters = [...username];

console.log(letters);


let fruit = ["apple", "banana", "orange", "grape", "kiwi"];
let vegetables = ["carrot", "broccoli", "asparagus"];
console.log(...fruit, ...vegetables, "bread", "eggs", "milk"); 

let newFruit = [...fruit];
//console.log(newFruit);


//rest parameters = ... allow us to represent an indefinite number of arguments as an array
//                        allow a function work with variable number of arguments by bundling them into an array

//                      sprear = expand an array into its elements
//                      rest = separate elements into an array



function openFridge(...foods){
    console.log(...foods);
}

function getFoods(...foods){
    return foods;
}

const food1 = "pizza";
const food2 = "burger";
const food3 = "hotdog";


let foods = getFoods(food1, food2, food3);
console.log(foods);


//example 2

function sum(...numbers){
    let result = 0;
    for(number of numbers){
        result += number;
    }
    return result;
}

const total = sum(1,2,3,4,5);
console.log(total);

//getting average

function getAverage(...numbers){
    let result = 0;
    for(number of numbers){
        result += number;
    }
    return result / numbers.length;
}

const average = getAverage(90, 90, 86, 84, 83);
console.log(`average: ${average}`);

//example 3


function combineString(...strings){
    return strings.join(" ");
}
const fullname = combineString("Mr.", "aime", "arson");

console.log(fullname); 


//============================= call back functions =============================

// call backs = function that is passed as an argument to another function 
//              and is executed after some operation has been completed.

//              used to handle asynchronous operations such as 
//                 1.fetching data from an API 
//                 2.reading a file
//                 3.Network request
//                 4.interacting with a database


hello(wait);


function hello(callback){
    console.log("hello");
    callback();
}

function wait(){
    console.log("wait");
}

function leave(){
    console.log("leave");
}

function goodbye(){
    console.log("goodbye");
}

//example 2

summaton(displayPage, 5, 10);  

function summaton(callback, x, y){
    let resu= x + y;
    callback(resu);
}

function displayResult(resu){
    console.log(`the result is: ${resu}`);
}

function displayPage(resu){
    document.getElementById("myH1").textContent = `the result is: ${resu}`;

}







