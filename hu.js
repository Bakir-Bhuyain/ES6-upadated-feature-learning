// const friends = (friend)=>{
//       const arrOfFriends = [];
//       for (let evenFriends of friend) {
//         if (evenFriends.length % 2 === 0) {
//           arrOfFriends.push(evenFriends);
//         }
//       }
//       return arrOfFriends;
// }
// const myFriend = ['kire', 'mire', 'kka', 'caka', 'ali'];
// console.log(friends(myFriend));




















// const friends = (friendsName) =>{
//       const evenFriends = [];
//       for (let lengthFriends of friendsName) {
//         if (lengthFriends.length % 2 === 0) {
//           evenFriends.push(lengthFriends);
//         }
//       }
//       return evenFriends;
// }
// const arrFriends = [ 'abid', 'nabid','sohel','raja'];
// console.log(friends(arrFriends));















const friendsName = (friendsLength) =>{
      const evenFriends = [];
      for (let lengthFriends of friendsLength) {
        if (lengthFriends.length % 2 === 0) {
          evenFriends.push(lengthFriends);
        }
      }
      return evenFriends;
}
const names = ['abul','mokbul'];
console.log(friendsName(names));


const arrow = (num1, num2)=>{
      const combined = [...num1, ...num2];
      return Math.max (...combined);
}
console.log(arrow([1, 2, 3],[4, 5, 6]));




const money = (total) =>{
      let sum = 0;
      for (let i = 0; i < total.length; i++) {
            sum += total[i] * total [i];
      }
      return sum / total.length;
}
console.log(money([2, 4, 6]));