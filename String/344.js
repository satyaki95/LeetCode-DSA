// Javascript method
var reverseString = function (s) {
  return s.reverse();
};

console.log(reverseString(["o", "l", "l", "e", "h"]));

// Less Run Time  Using Two Pointer
var reverseString2 = function (s) {
  let start = 0;
  let end = s.length - 1;

  while (start <= end) {
    let temp = s[start];
    s[start] = s[end];
    s[end] = temp;
    start++;
    end--;
  }
};

console.log(reverseString2(["o", "l", "l", "e", "h"]));

// Another Type
let str = "Geeks";

let data = str.split("").reverse().join("");

console.log(data);
