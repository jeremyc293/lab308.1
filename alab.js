// Part 1a
const n1 = 10;
const n2 = 15;
const n3 = 20;
const n4 = 5;

const allDivisibleBy5 =
  n1 % 5 === 0 &&
  n2 % 5 === 0 &&
  n3 % 5 === 0 &&
  n4 % 5 === 0;

console.log(allDivisibleBy5);

// Part 1b

let Roger = n1 > n4
console.log(Roger) //True



// pt1c

let Roger2 = n2 - n1
console.log(Roger2) //5

// pt1.d

let Roger3 = Roger2 * n3
console.log(Roger3) //100



let Roger4 = 100 % n4
console.log(Roger4) // 0

// Change the way that isOver25 calculates so that we do not need
// to use the NOT operator (!) in other logic comparisons.
// Rename the variable as appropriate.
const isLess25 = n1 < 25 || n2 < 25 || n3 < 25 || n4 < 25;
console.log(isLess25) // 0

// part 2

let number1 = (1500 / 55) * 30;
console.log(number1);
// You will need 818.18 gallons of gas for the entire trip, the budget will not be enough for the entire trip, it will take 27.27 hours

let number2 = (1500 / 60) * 28;
console.log(number2);
// You will need 700 gallons of gas for the entire trip, the budget will not be enough for the entire trip, it will take 25 hours

let number3 = (1500 / 75) * 23;
console.log(number3);
// You will need 460 gallons of gas for the entire trip, the budget will not be enough for the entire trip, it will take 20 hours

// The trip makes the most sense at 75 miles an hour. 

// Part 3

let number4 = (1500 / 130) * 6;
console.log(number4)
// It will take driving at 130 miles an hour at 6 gallons per hour totaling 69 gallons of gas to make it on the 175$ budget.