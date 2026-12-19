// // // QUESTION 1
// var city = "Karachi" 
// var yourCity = prompt( " Enter your city ")
// if(
//    city==yourCity )
// {
//     document.write( "Welcome to city of lights  " )
// }
// else { document.write( " Islamabad ")}

// --------------------------------------------------------------------------------------------
// // // QUESTION 2 
// var  larka = "male"
// var  larki  = "female"
// var gender = prompt("Enter your gender")
// if (larka == "male") {
//  document.write("Good Morning Sir")
// }
//  else (larki== "female") {
//     document.write("Good Morning Ma'am")
//   }
//    else{
//     document.write("invalid ")
// }

// --------------------------------------------------------------------------------------------
// // // QUESTION 3
// var color = prompt("Enter traffic signal color");
// if (color === "red") {
//   document.write("Must Stop");
// }
// else if (color === "yellow") {
//    document.write  ("Ready to move");
// }
// else if (color === "green") {
//     document.write ("Move now");
// }
// else {
//    document.write  ("Invalid color");
// }

// --------------------------------------------------------------------------------------------
// // //  QUESTION 4
// var fuel = + prompt("Enter remaining fuel in litres")
// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car")
// }
// else {
//     alert("Fuel is sufficient")
// }

// --------------------------------------------------------------------------------------------
// // //  QUESTION 5
// a.
// var a = 4; 
// if (++a === 5){ 
// alert("given condition for variable a is true")
// }

// b.
//  var b = 82; 
// if (b++ === 83){ 
// alert("given condition for variable b is true")
// } 

// c.
// var c = 12; 
// if (c++ === 13){ 
// alert("condition 1 is true"); 
// } 
// if (c === 13){ 
// alert("condition 2 is true"); 
// } 
// if (++c < 14){ 
// alert("condition 3 is true"); 
// } 
// if(c === 14){ 
// alert("condition 4 is true"); 
// } 

//d.
//  var materialCost = 20000; 
// var laborCost = 2000; 
// var totalCost = materialCost + laborCost; 
// if (totalCost === laborCost + materialCost){ 
// alert("The cost equals"); 
// } 

// e.
//  if (true){ 
// alert("True"); 
// } 
// if (false){ 
// alert("False"); 
// }

//  f.
//  if("car" < "cat"){ 
// alert("car is smaller than cat"); 
// }

// --------------------------------------------------------------------------------------------
// // //  QUESTION 6
// Input marks of three subjects
    // var subject1 = +prompt("Enter marks of Subject 1:");
    // var subject2 = +prompt("Enter marks of Subject 2:");
    // var subject3 = +prompt("Enter marks of Subject 3:");
    // // Calculate total marks
    // var totalMarks = 300;
    // // Calculate obtained marks
    // var obtainedMarks = subject1 + subject2 + subject3;
    // // Calculate percentage
    // var percentage = (obtainedMarks / totalMarks) * 100;
    // // Grade and Remarks
    // var grade;
    // var remarks;
    // if (percentage >= 80) {
    //     grade = "A-one";
    //     remarks = "Excellent";
    // }
    // else if (percentage >= 70) {
    //     grade = "A";
    //     remarks = "Good";
    // }
    // else if (percentage >= 60) {
    //     grade = "B";
    //     remarks = "You need to improve";
    // }
    // else {
    //     grade = "Fail";
    //     remarks = "Sorry";
    // }
    // document.write("<h1>Marks Sheet</h1>");
    // document.write("<br>");
    // document.write("Total marks : " + totalMarks + "<br>");
    // document.write("Marks obtained : " + obtainedMarks + "<br>");
    // document.write("Percentage : " + percentage.toFixed(0) + "%<br>");
    // document.write("Grade : " + grade + "<br>");
    // document.write("Remarks : " + remarks);
  
// --------------------------------------------------------------------------------------------
// //  QUESTION 7
//     var secretNumber = 7;
//     var userGuess = +prompt("Guess a number between 1 to 10:");
//     if (userGuess == secretNumber) {
//         alert("Bingo! Correct answer");
//     }
//     else if (userGuess + 6 == secretNumber) {
//         alert("Close enough to the correct answer");
//     }
//     else {
//  alert("Sorry! Wrong answer");
//     }

// --------------------------------------------------------------------------------------------
// //  QUESTION 8
// var number = +prompt("Enter any number:");
//     if (number % 3 == 0) {
//         alert("The number is divisible by 3");
//     }
//     else {
//         alert("The number is not divisible by 3");
//     }

// --------------------------------------------------------------------------------------------
// //  QUESTION 9
// var number = +prompt("Enter any number:");
//     if (number % 2 == 0) {
//         alert("The number is Even");
//     }
//     else {
//         alert("The number is Odd");
//     }

// --------------------------------------------------------------------------------------------
// //  QUESTION 10
// var temperature = +prompt("Enter today's temperature:");
//     if (temperature > 40) {
//         alert("It is too hot outside.");
//     }
//     else if (temperature > 30) {
//         alert("The Weather today is Normal.");
//     }
//     else if (temperature > 20) {
//         alert("Today's Weather is cool.");
//     }
//     else if (temperature > 10) {
//         alert("OMG! Today's weather is so Cool.");
//     }
//     else {
//         alert("Temperature is very low.");
//     }

// --------------------------------------------------------------------------------------------
// // //  QUESTION 11
//     var num1 = +prompt("Enter first number:");
//     var num2 = +prompt("Enter second number:");
//     var operation = prompt("Enter operation (+, -, *, /, %):");
//     var result;
//     if (operation == "+") {
//         result = num1 + num2;
//         alert("Addition = " + result);
//     }
//     else if (operation == "-") {
//         result = num1 - num2;
//         alert("Subtraction = " + result);
//     }
//     else if (operation == "*") {
//         result = num1 * num2;
//         alert("Multiplication = " + result);
//     }
//     else if (operation == "/") {
//         if (num2 != 0) {

//             result = num1 / num2;
//             alert("Division = " + result);
//         }
//         else {
//             alert("Cannot divide by zero");
//         }
//     }
//     else if (operation == "%") {
//         result = num1 % num2;
//         alert("Modulus = " + result);
//     }
//     else {
//         alert("Invalid operation");
//     }