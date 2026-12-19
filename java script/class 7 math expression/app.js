// // HEADING 
////// MATH EXPRESSIONS //////

//  Q1. Addition (13 + 9)
// var num1 = 13;
// var num2 = 9;
// var sum = num1 + num2;
// alert("Sum of 13 and 9 is " + sum);
//  answer : Sum of 13 and 9 is 22
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------


// //  Q2. Addition
//     var num1 = 13;
//     var num2 = 9;
//     var sum = num1 + num2;
//     alert("Sum of 13 and 9 is " + sum);
//     //  answer :Sum of 13 and 9 is 22

//     // Subtraction
//     var subtraction = num1 - num2;
//     alert("Result of subtracting 9 from 13 is " + subtraction);
// //  answer :Result of subtracting 9 from 13 is 4

//     // Multiplication
//     var multiplication = num1 * num2;
//     alert("Multiplication of 13 and 9 is " + multiplication);
// //  answer :Multiplication of 13 and 9 is 117

//     // Division
//     var division = num1 / num2;
//     alert("Division of 13 and 9 is " + division);
// //  answer :Division of 13 and 9 is 1.4444444444444444

//     // Modulus
//     var modulus = num1 % num2;
//     alert("Modulus of 13 and 9 is " + modulus);
// //  answer :Modulus of 13 and 9 is 4
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------

// // Question 3
// // a. Declare a variable
//     var num;

//     // b. Show value after declaration
//     document.write("Value after variable declaration is: " + num + "<br>");

//     // c. Initialize variable
//     num = 3;

//     // d. Show initial value
//     document.write("Initial value: " + num + "<br>");

//     // e. Increment variable
//     num++;

//     // f. Show value after increment
//     document.write("Value after increment is: " + num + "<br>");

//     // g. Add 7 to variable
//     num = num + 7;

//     // h. Show value after addition
//     document.write("Value after addition is: " + num + "<br>");

//     // i. Decrement variable
//     num--;

//     // j. Show value after decrement
//     document.write("Value after decrement is: " + num + "<br>");

//     // k. Find remainder
//     var remainder = num % 3;
//     document.write("The remainder is: " + remainder);
  
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------

// //Question 4
// // Store ticket price in a variable
//     var ticketPrice = 600;
//     // Store number of tickets
//     var ticketQuantity = 5;
//     // Calculate total cost
//     var totalCost = ticketPrice * ticketQuantity;
//     // Display result in browser
//     document.write("Total cost to buy 5 tickets to a movie is " + totalCost + " PKR");

// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------

// // Question 5
//     var number = 4;
//     document.write("Multiplication table of " + number + "<br><br>");
//     document.write(number + " x 1 = " + (number * 1) + "<br>");
//     document.write(number + " x 2 = " + (number * 2) + "<br>");
//     document.write(number + " x 3 = " + (number * 3) + "<br>");
//     document.write(number + " x 4 = " + (number * 4) + "<br>");
//     document.write(number + " x 5 = " + (number * 5) + "<br>");
//     document.write(number + " x 6 = " + (number * 6) + "<br>");
//     document.write(number + " x 7 = " + (number * 7) + "<br>");
//     document.write(number + " x 8 = " + (number * 8) + "<br>");
//     document.write(number + " x 9 = " + (number * 9) + "<br>");
//     document.write(number + " x 10 = " + (number * 10) + "<br>");  

// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------

// // Question 6
// // a. Store Celsius temperature
//     var celsius = 12;

//     // b. Convert Celsius into Fahrenheit
//     var fahrenheit = (celsius * 9/5) + 32;
//     document.write(celsius + "°C is " + fahrenheit + "°F<br>");

//     // c. Store Fahrenheit temperature
//     var tempFahrenheit = 68;

//     // d. Convert Fahrenheit into Celsius
//     var tempCelsius = (tempFahrenheit - 32) * 5/9;
//     document.write(tempFahrenheit + "°F is " + tempCelsius + "°C");

// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------

// // Question 6 
// // Store item prices
//     var priceItem1 = 500;
//     var priceItem2 = 300;

//     // Store ordered quantities
//     var quantityItem1 = 2;
//     var quantityItem2 = 3;

//     // Store shipping charges
//     var shippingCharges = 200;

//     // Calculate total price of item 1
//     var totalItem1 = priceItem1 * quantityItem1;

//     // Calculate total price of item 2
//     var totalItem2 = priceItem2 * quantityItem2;

//     // Calculate total cost
//     var totalCost = totalItem1 + totalItem2 + shippingCharges;

//     // Display shopping receipt
//     document.write("<h3>Shopping Cart</h3>");
//     document.write("Price of item 1 is " + priceItem1 + "<br>");
//     document.write("Quantity of item 1 is " + quantityItem1 + "<br>");
//     document.write("Total price of item 1 is " + totalItem1 + "<br><br>");
//     document.write("Price of item 2 is " + priceItem2 + "<br>");
//     document.write("Quantity of item 2 is " + quantityItem2 + "<br>");
//     document.write("Total price of item 2 is " + totalItem2 + "<br><br>");
//     document.write("Shipping Charges: " + shippingCharges + "<br><br>");
//     document.write("Total Cost: " + totalCost + " PKR");
//      //answer:Shopping Cart
// Price of item 1 is 500
// Quantity of item 1 is 2
// Total price of item 1 is 1000
// Price of item 2 is 300
// Quantity of item 2 is 3
// Total price of item 2 is 900
// Shipping Charges: 200
// Total Cost: 2100 PKR

// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------

// // Question 7
// // Store item prices
//     var priceItem1 = 560;
//     var priceItem2 = 200;
//     // Store ordered quantities
//     var quantityItem1 = 2;
//     var quantityItem2 = 5;
//     // Store shipping charges
//     var shippingCharges = 150;
//     // Calculate total cost of item 1
//     var totalItem1 = priceItem1 * quantityItem1;
//     // Calculate total cost of item 2
//     var totalItem2 = priceItem2 * quantityItem2;
//     // Calculate total order cost
//     var totalCost = totalItem1 + totalItem2 + shippingCharges;
//     // Display receipt in browser
//     document.write("<h3>Shopping Cart</h3>");
//     document.write("Price of item 1 is " + priceItem1 + "<br>");
//     document.write("Quantity of item 1 is " + quantityItem1 + "<br>");
//     document.write("Price of item 2 is " + priceItem2 + "<br>");
//     document.write("Quantity of item 2 is " + quantityItem2 + "<br>");
//     document.write("<br>");
//     document.write("Shipping Charges " + shippingCharges + "<br>");
//     document.write("<br>");
//     document.write("Total cost of your order is " + totalCost + " PKR");
//     //answer:Shopping Cart
// Price of item 1 is 560
// Quantity of item 1 is 2
// Price of item 2 is 200
// Quantity of item 2 is 5
// Shipping Charges 150
// Total cost of your order is 2270 PKR

// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------

// Question 8




