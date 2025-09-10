const max = Math.max(25, 54, 55, 85, 45, 65, 99);
// console.log(max);
const numbers = [25, 44, 45, 65, 22 , 85, 66, 99, 85, 24];
const num = Math.max(...numbers);
// console.log(...numbers)
console.log(num);



//spread operator 
const number = [12 , 25, 21, 14, 25];
const againNumber = number;
const spreadNumber =[...number];
// console.log(...againNumber);
number.push(10);
console.log(spreadNumber);
console.log(number);




const friendNo = [22, 54, 48, 59, 65, 23, 47, 44, 58];
const friendHave = friendNo;
const friendLeave = [...friendNo,9999]
friendNo.push(584);
console.log(friendLeave);
console.log(friendNo);


const cow = [2, 1, 2, 4, 3, 8, 4];
const extraCow = cow ;
const excetCow = [...cow,5];
cow.push(9);
console.log(cow);
console.log(excetCow);