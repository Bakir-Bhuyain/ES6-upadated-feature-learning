//number or string type check 
const number = '23';
if (typeof number === 'number' ){
      console.log('value is a number ')
}else(
      console.log('value is not a number')
)

const numbers = [3,2,5,8,7];
const person = {
      name : "bakir",
      age : 25,
      height :5.8,
      weight : 59,
}
console.log(typeof person);
console.log(Array.isArray(numbers));


function add (num1 , num2=0){
      const result = num1 + num2 ;
      console.log(num1,num2, result);
      return result;
}

// const sum = add(50,12);
// const sum = add(50,);
const sum = add(5,);

function fullName (first , second = ''){
      const full = first + ' ' + second;
      return full;
}
function friends (numbs = []){

}
function human(man = {}){

}



const newF = (personAge) => personAge.age;
const person2 = {
      name : 'hemal',
      age: 25,
}
const newP = newF(person2);
console.log(newP);

const getFourth = (indexOf4) => indexOf4[4];
const fourth = getFourth([25,54,58,65,255,74,45,41,25]);
console.log(fourth);




function getId (name1,name2 = ''){
      const id = name1+name2;
      return id;
}
