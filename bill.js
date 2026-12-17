
// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

// Convert text to a number
const bill = Number(billText);

// Find the leftover amount
const leftover = bill % friends;

// Calculate each friend's share
const share = (bill - leftover) / friends;

// Check if the number of friends is even
const isEven = friends % 2 === 0;

// Check if the wallet has enough money
const canPay = wallet >= share && bill > 0;

// Compare using strict equality
const isBill87 = bill === 87;

// Print results
console.log("Total bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover:", leftover);
console.log("Is the number of friends even?", isEven);
console.log("Can pay?", canPay);
console.log("Is the bill 87?", isBill87);

// Check invalid number
console.log("Number ten:", Number("ten"));
// Number("ten") returns NaN because "ten" cannot be converted into a number.
