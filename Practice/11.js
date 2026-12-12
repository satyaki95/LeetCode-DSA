// Search element in array

let arr = [20, 40, 60, 5, 10, 17, 80, 99];

let item = 10;
let index = undefined;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === item) {
    index = i;
  }
}

console.log(index);

console.log(arr.indexOf(item)); // default function
