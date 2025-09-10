const glass = {
      color: 'golden',
      price: 22,
      name: 'glass',
      isCleaned : true
}
// console.log(glass);
const keys = Object.keys(glass);
//[ 'color', 'price', 'name' ]
console.log(keys);

const values = Object.values(glass);
// ["golden", 22, "glass"];
console.log(values);

const entries = Object.entries(glass);
console.log(entries);

const mult = (a,b,c) => (a*b*c);
const total = mult(3,3,3);
console.log(total);

const job = 'i am a.'
const role = 'developer.'
const love = ' i love coding.'
const hole = `hello ${job}
            passionet ${role}
            and${love}`;
console.log(hole);


const arrow = (name,age=0) => (name+age);
const person = arrow('Bakir');
console.log(person);


const friends = (names) => {
      const evenFriends = [];
  for (const name of names) {
    if(name.length % 2 === 0){
      evenFriends.push(name);
    }
  }
  return evenFriends;
}
const friendsName = ["abid", "nabid", "rahim", "karim"];
console.log(friends(friendsName));