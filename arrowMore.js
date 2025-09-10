const value = (a,b) => a+b;
const max = (n,v) => n*v;



const details = (personAge) => personAge.age;
const person ={
      name: 'bakir',
      age:25,
}
const accessAge = details(person);
console.log(accessAge);


const getThird = (getIt) => getIt[2];
const third = getThird([2,5,4,8,9]);
console.log(third);


const pi = () => Math.PI;
console.log(pi());