// ===================== QUESTION 1 =====================
// Current date & time
function showDateTime() {
    var now = new Date();
    document.write("<h3>1) Current Date & Time</h3>");
    document.write(now + "<br><br>");
}
showDateTime();


// ===================== QUESTION 2 =====================
// Greet user with full name
function greetUser(firstName, lastName) {
    document.write("<h3>2) Greeting</h3>");
    document.write("Hello " + firstName + " " + lastName + "<br><br>");
}
greetUser("Hunain", "Amir");


// ===================== QUESTION 3 =====================
// Add two numbers
function addNumbers(num1, num2) {
    return num1 + num2;
}
document.write("<h3>3) Addition</h3>");
document.write("Sum is: " + addNumbers(10, 20) + "<br><br>");


// ===================== QUESTION 4 =====================
// Calculator
function calculator(num1, num2, operator) {
    if (operator === "+") {
        return num1 + num2;
    } else if (operator === "-") {
        return num1 - num2;
    } else if (operator === "*") {
        return num1 * num2;
    } else if (operator === "/") {
        return num1 / num2;
    } else {
        return "Invalid Operator";
    }
}
document.write("<h3>4) Calculator</h3>");
document.write("Result: " + calculator(10, 5, "*") + "<br><br>");


// ===================== QUESTION 5 =====================
// Square of number
function square(num) {
    return num * num;
}
document.write("<h3>5) Square</h3>");
document.write("Square is: " + square(6) + "<br><br>");


// ===================== QUESTION 6 =====================
// Factorial
function factorial(num) {
    var fact = 1;
    for (var i = 1; i <= num; i++) {
        fact = fact * i;
    }
    return fact;
}
document.write("<h3>6) Factorial</h3>");
document.write("Factorial is: " + factorial(5) + "<br><br>");


// ===================== QUESTION 7 =====================
// Counting
function counting(start, end) {
    document.write("<h3>7) Counting</h3>");
    for (var i = start; i <= end; i++) {
        document.write(i + " ");
    }
    document.write("<br><br>");
}
counting(1, 10);


// ===================== QUESTION 8 =====================
// Hypotenuse using nested function
function calculateHypotenuse(base, perpendicular) {

    function calculateSquare(value) {
        return value * value;
    }

    var hypotenuse = Math.sqrt(
        calculateSquare(base) + calculateSquare(perpendicular)
    );
    return hypotenuse;
}

document.write("<h3>8) Hypotenuse</h3>");
document.write("Hypotenuse is: " + calculateHypotenuse(3, 4) + "<br><br>");


// ===================== QUESTION 9 =====================
// Area of rectangle
function rectangleArea(width, height) {
    return width * height;
}
document.write("<h3>9) Area of Rectangle</h3>");
document.write("Area (values): " + rectangleArea(5, 10) + "<br>");

var w = 7;
var h = 4;
document.write("Area (variables): " + rectangleArea(w, h) + "<br><br>");


// ===================== QUESTION 10 =====================
// Palindrome check
function isPalindrome(str) {
    var reversed = str.split("").reverse().join("");
    if (str === reversed) {
        return "Palindrome";
    } else {
        return "Not Palindrome";
    }
}
document.write("<h3>10) Palindrome</h3>");
document.write(isPalindrome("madam") + "<br><br>");


// ===================== QUESTION 11 =====================
// Capitalize first letter of each word
function capitalizeWords(sentence) {
    var words = sentence.split(" ");
    for (var i = 0; i < words.length; i++) {
        words[i] = words[i][0].toUpperCase() + words[i].slice(1);
    }
    return words.join(" ");
}
document.write("<h3>11) Capitalize Words</h3>");
document.write(capitalizeWords("the quick brown fox") + "<br><br>");


// ===================== QUESTION 12 =====================
// Longest word
function longestWord(sentence) {
    var words = sentence.split(" ");
    var longest = "";
    for (var i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }
    return longest;
}
document.write("<h3>12) Longest Word</h3>");
document.write(longestWord("Web Development Tutorial") + "<br><br>");


// ===================== QUESTION 13 =====================
// Count letter occurrences
function countLetter(str, letter) {
    var count = 0;
    for (var i = 0; i < str.length; i++) {
        if (str[i].toLowerCase() === letter.toLowerCase()) {
            count++;
        }
    }
    return count;
}
document.write("<h3>13) Letter Count</h3>");
document.write(countLetter("JSResourceS.com", "o") + "<br><br>");


// ===================== QUESTION 14 =====================
// Circle calculations
function calcCircumference(radius) {
    var circumference = 2 * Math.PI * radius;
    document.write("Circumference is " + circumference.toFixed(2) + "<br>");
}

function calcArea(radius) {
    var area = Math.PI * radius * radius;
    document.write("Area is " + area.toFixed(2) + "<br>");
}

document.write("<h3>14) Circle</h3>");
calcCircumference(5);
calcArea(5);
