let data = [3, 7, 12, 34, 56, 78, 90];
let data2 = [4, 8, 13, 35, 57, 79, 91];

let data3 = [];
let data4 = [...data, ...data2]; // js methods spread operator

for (let i = 0; i < data.length; i++) {
  data3[i] = data[i];
}

for (let i = 0; i < data2.length; i++) {
  data3[data3.length + i] = data2[i];
}
console.log(data4);
