
type Student = {
  name: string;
  marks: number[];
};

// Student object
let student: Student = {
  name: "Sneha",
  marks: [70, 80, 90]
};

// Function to calculate total
function calculateTotal(marks: number[]): number {
  return marks.reduce((sum, mark) => sum + mark, 0);
}

// Function to calculate grade
function calculateGrade(total: number): string {
  if (total >= 240) return "A";
  if (total >= 180) return "B";
  return "C";
}

// Function called from HTML
function showResult(): void {
  let total = calculateTotal(student.marks);
  let grade = calculateGrade(total);

  document.getElementById("output")!.innerText =
    `Name: ${student.name}, Total: ${total}, Grade: ${grade}`;
}