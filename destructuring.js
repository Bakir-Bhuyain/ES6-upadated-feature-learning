const actor = {
      name: 'hero alom',
      age:20,
      phone:'012547890'
}
const {name,age,phone} = actor;
// console.log(name);
// console.log(age);
// console.log(phone);

// const number = [21, 25, 12, 23];
// const [first,second] =number;
// const [x,y]= (2.1);

//advanced use case 
function doubleThem (num1, num2){
      return [num1*2, num2*4];
}
const [a,b] = doubleThem(4,5);
console.log(a,b);






function doubleIt (a,b){
      return [a*5,b*4];
}
const [c,d] = doubleIt(7,8);
console.log(c,d);