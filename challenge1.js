function getGrade(marks) {
    if (marks > 100 || marks < 0) {
        return "Invalid input. Enter marks between 0 and 100.";
    }
    if (marks > 79) return "A";
    else if (marks >= 60) return "B";
    else if (marks >= 49) return "C";
    else if (marks >= 40) return "D";
    else return "E";
}
// Example usage:
let marks = 85;
console.log(`Grade: ${getGrade(marks)}`);
