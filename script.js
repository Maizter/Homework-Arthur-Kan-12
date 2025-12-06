// task 1 //
const arr = [12, 7, 9, 20, 15, 4, 2, 27];

let found = false;

arr.forEach((num, index) => {
  if (num % 3 === 0) {
    console.log(`Number: ${num}, Index: ${index}`);
    found = true;
  }
});

if (!found) {
  console.log("The array is not divisible by 3");
}

// task 2 //
const letters = ["a", "B", "d", "Q", "z", "T"];

const result = letters.map((letter) => {
  if (letter === letter.toUpperCase()) {
    return "U";
  } else {
    return "L";
  }
});

console.log(result);

// task 3 //
const arr1 = ["a", "b", "c", "d", "e", "f"];

const newArr = arr1.map((value, index) => {
  if (index % 2 === 0) {
    return index;
  }
  return value;
});

console.log(newArr);

// task 4 //
function adultsOnly(ages) {
  return ages.filter((age) => age > 18);
}

const ages = [12, 25, 17, 30, 18, 19];

const result1 = adultsOnly(ages);
console.log(result1);

// task 5 //
function removeIndex3(arr2) {
  return arr2.filter((value, index) => index !== 3);
}

const arr2 = [2, 4, 1, 2, 7, 2, 8];
const result2 = removeIndex3(arr2);
console.log(result2);

// task 6 //
let names = ["David", "Maya", "Roni"]; // מערך חיצוני

function addName(newName) {
  names = [...names, newName];
}

addName("Arthur");
console.log(names);

// task 7 //
const arr3 = ["David", "Sara", "Noa"];
const arr4 = ["Lior", "Maya", "Omer"];

const merged = [...arr3, ...arr4];

console.log(merged);
