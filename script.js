
a=10;
document.write("Result:"+"<br>"+"The value of:"+" "+ a + "<br>" );
document.write("..............................................."+"<br><br>");

document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br><br><hr>");


// TASK 2

var a = 2;
var b = 1;
var result = --a - --b + ++b + b--;


document.write("a is: " + a + "<br>");
document.write("b is: " + b + "<br>");
document.write("result is  " + result +"<br><br>");


document.write("Explanation:<br>");
document.write("--a = 1 <br>");
document.write("--a - --b = 1 - 0 = 1 <br>");
document.write("--a - --b + ++b = 1 - 0 + 1 = 2 <br>");
document.write("--a - --b + ++b + b-- = 1 - 0 + 1 + 1 = 3 <br><hr>");

// TASK 3

var userName = prompt ("Enter your name");
document.write("Hello " + userName + "! Have a Great Day " + "<br><hr>");

// TASK 5
var number = prompt("Enter the number of table" , "5");

var num = 5;
document.write(num + " x 1 = " + (num * 1) + "<br>");
document.write(num + " x 2 = " + (num * 2) + "<br>");
document.write(num + " x 3 = " + (num * 3) + "<br>");
document.write(num + " x 4 = " + (num * 4) + "<br>");
document.write(num + " x 5 = " + (num * 5) + "<br>");
document.write(num + " x 6 = " + (num * 6) + "<br>");
document.write(num + " x 7 = " + (num * 7) + "<br>");
document.write(num + " x 8 = " + (num * 8) + "<br>");
document.write(num + " x 9 = " + (num * 9) + "<br>");
document.write(num + " x 10 = " + (num * 10) +"<hr>");

// TASK 6
var subject1 = prompt("Enter name of subject 1");
var subject2 = prompt("Enter name of subject 2");
var subject3 = prompt("Enter name of subject 3");

var totalMarksEach= 100;

var marks1 = Number(prompt("Enter obtained marks for  " + subject1));
var marks2 = Number(prompt("Enter obtained marks for  " + subject2));
var marks3 = Number(prompt("Enter obtained marks for  " + subject3));

var totalMarks = totalMarksEach * 3;
var marksObtained = marks1 + marks2 + marks3;

var percentage1 = (marks1 / totalMarksEach) * 100;
var percentage2 = (marks2 / totalMarksEach) * 100;
var percentage3 = (marks3 / totalMarksEach) * 100;

var totalPercentage = (marksObtained / totalMarks) * 100;

document.write("Subject: Total Obtained Percentage <br><br>");
document.write(subject1 + " " + totalMarksEach + " "+ marks1 + " " + percentage1 + "% <br>");
document.write(subject2 + " " + totalMarksEach + " "+ marks2 + " " + percentage2 + "% <br>");
document.write(subject3 + " " + totalMarksEach + " "+ marks3 + " " + percentage3 + "% <br>");


document.write("Total" + " "+ totalMarks + " " + marksObtained + " " + totalPercentage + "%");