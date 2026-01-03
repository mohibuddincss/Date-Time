// let currentDate = new Date();
// currentDate.setFullYear(2003);
// currentDate.setDate(25);
// console.log(currentDate);

// let currentDate = new Date("November 27 , 2003");
// console.log(currentDate.getDay());
// console.log(currentDate.getMonth());
// console.log(currentDate.getFullYear());
// console.log(currentDate.getHours());
// console.log(currentDate.getMinutes());
// console.log(currentDate.getSeconds());
// console.log(currentDate.getMilliseconds());
// console.log(typeof currentDate);
// console.log(currentDate.toString());

// console.log(currentDate.getTime());

  const userDob = prompt("Enter your Date Of Birth (YYYY-MM-DD)");
 calculateAge(userDob)
function calculateAge(userage){
 let  birth = new Date(userage).getTime();
 let currentDate = new Date().getTime();

 let totalMilisecond = currentDate - birth;
 let ageInYear = totalMilisecond / 1000 / 60 /60 /24/365;
console.log(Math.round(ageInYear));

}

// calculateAge("May 19 ,2005");
// calculateAge("July 16 , 2007");
// calculateAge("july 23 , 2012");