// Student object
var student = {
    name: "Sneha",
    marks: [70, 80, 90]
};
// Function to calculate total
function calculateTotal(marks) {
    return marks.reduce(function (sum, mark) { return sum + mark; }, 0);
}
// Function to calculate grade
function calculateGrade(total) {
    if (total >= 240)
        return "A";
    if (total >= 180)
        return "B";
    return "C";
}
// Function called from HTML
function showResult() {
    var total = calculateTotal(student.marks);
    var grade = calculateGrade(total);
    document.getElementById("output").innerText =
        "Name: ".concat(student.name, ", Total: ").concat(total, ", Grade: ").concat(grade);
}
