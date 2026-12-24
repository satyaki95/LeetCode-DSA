// function recursion(data) {
//   console.log(data);

//   if (data < 10) {
//     recursion(data + 1);
//   }
// }

// let data = 0;
// recursion(data);

function factorial(fact) {
  if (fact === 0) {
    return 1;
  }
  return fact * factorial(fact - 1);
}

console.log(factorial(5));
