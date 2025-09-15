const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(numbers);

const newNumbers = [...numbers, 11, 12];
console.log(newNumbers);
console.log(...numbers);

const sum = (...rest) => {
  console.log(rest);
};
sum(1, 2, 4);
