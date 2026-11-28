let studentName = "Prashant";

let marks1 = 85;
let marks2 = 78;
let marks3 = 92;

let total = marks1 + marks2 + marks3;
let percentage = total / 3;

console.log("Student Name: " + studentName);
console.log("Total Marks: " + total);
console.log("Percentage: " + percentage);

if (percentage >= 75) {
    console.log("Grade: A");
} else if (percentage >= 60) {
    console.log("Grade: B");
} else if (percentage >= 40) {
    console.log("Grade: C");
} else {
    console.log("Grade: Fail");
}

if (percentage > 80 && marks1 > 60 && marks2 > 60 && marks3 > 60) {
    console.log("Eligible for Scholarship");
} else {
    console.log("Not Eligible for Scholarship");
}

let sum = 0;

console.log("Even Numbers from 1 to 20:");

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
        sum += i;
    }
}

console.log("Sum of Even Numbers = " + sum);
