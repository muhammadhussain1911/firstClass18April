console.log("Js is running");

var myName = "Hussain";
var myName = "Abdullah";
document.writeln(myName);

let myAge = 23;
myAge = 24;
document.writeln(myAge);

const myGender = "Male";
// myGender = "Female";
document.writeln(myGender);
document.writeln("<br/> <br/>");

// console.log(10 == "10");
// console.log(10 === 10);

if (myAge > 18) {
  document.writeln("Abdullah is eligible for vote.");
} else {
  document.writeln("Abdullah is not eligible for vote.");
}
document.writeln("<br/> <br/>");
let time = "dayTime";

// if (time === "dayTime") {
//   document.writeln("Sun is shining");
//   document.body.style.backgroundColor = "white";
// } else {
//   document.writeln("Moon is shining");
//   document.body.style.backgroundColor = "black";
// }

let firstName = "Abdullah";
let lastName = "Afzal";

document.writeln("Muhammad " + firstName + " " + lastName);

document.writeln("<br/> <br/>");
document.writeln(`<h1>Muhammad ${firstName} ${lastName}</h1>`);
