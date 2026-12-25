// Task 5: School Marks Entry

// Real-world example: a teacher enters one mark for each student.
const studentMarks = [78, 45, 92, 36, 67, 55, 88, 40, 72, 29];
const passingMark = 40;  //this is student's mark passing limit

let totalMarks = 0;//why am i keeping here the in zero because when try to add some number value dont change and confuse
let passCount = 0;

for (let student = 0; student < studentMarks.length; student++) {
    const mark = studentMarks[student];
    const result = mark >= passingMark ? 'Pass' : 'Fail';

    totalMarks += mark;

    if (mark >= passingMark) {
        passCount++;
    }

    console.log(`Student ${student + 1}: ${mark} marks - ${result}`);
}

const averageMarks = totalMarks / studentMarks.length;

console.log(`Total marks: ${totalMarks}`);
console.log(`Average marks: ${averageMarks.toFixed(2)}`);
console.log(`Pass count: ${passCount}`);


