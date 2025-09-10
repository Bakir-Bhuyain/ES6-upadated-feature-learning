function add (a,b){
      const result = a+b;
      return result;
}
const total =add (55,45);
console.log(total);


function num (c,d){
      const wholeNum = c + d;
      return wholeNum;
}
const num2 = num(22,87);
console.log(num2);


//arrow function 
// const add3 = (a,b) => a+b;
// const sum = add3(95,5);
// console.log(sum);


const add4 = (num1, num2, num3, num4) => num1*num2*num3*num4
const sum = add4(2,2,4,3);
console.log(sum);
