// // here based on employee
// // why i kept here the 
let epmloyees = [
  {
    id: "EMP001",
    name: "Asfak",
    department: "Software",
    role: " FullStack Software developer",
    salary: 150000,
    status: "active",
  },
  {
    id: "EMP002",
    name: "Ahsan",
    department:"Software",
    role:"Super Senior FullStack Software Engineer",
    salary: 400000,
    status: "active",
  },
  {
    id: "EMP003",
    name: "Ruskan",
    department:"Software",
    role: "Software fullstack developer",
    salary: 249999,
    status: "active"
  },
  {
    id: "EMP004",
    name:"Nowsh",
    department: "Software",
    role: "fullstack Software developer",
    salary: 250000,
    status: "active",
  },
  {
    id: "EMP004",
    name: "Nabeela",
    department: "Software",
    role: "Software fullstack developer",
    salary: 220000,
    status: "inactive",
  },
];



let  totalExpense = 0;

for(let epmloyee of epmloyees){

totalExpense += epmloyee.salary;

// console.log(`totalExpense : ${totalExpense }/-`);

if(epmloyee.status === "inactive"){
    console.log('====================== this Area Inactive ==============================');
    console.log(`Inactive Employee's Id : ${epmloyee.id}`);
    console.log(`Inactive Employee's Name : ${epmloyee.name}`);
    console.log(`Inactive Employee's role : ${epmloyee.role}`);
    console.log(`Inactive Employee's department : ${epmloyee.department}`);
    continue;
}else{
    console.log('====================== this Area Active ==============================');
    console.log(`Active Employee ID : ${epmloyee.id}`);
    console.log(`Active Employee Name : ${epmloyee.name}`);
    console.log(`Active Employee Salary : ${epmloyee.salary}`);
    console.log(`totalExpense : ${totalExpense }/-`);

}

}


















// below block of code are for training

//  department employees Salary lists 
// now here get the complete idea with loop 
// i know for loop and while loop and do while loop

// let array= ["Asfak","top model inteliget","siper power","extrodnary"];

// console.log(array);
// for(let i=0;i<array.length;i++){
//     console.log(array[i]);
// }
// when comes the count based

// let i=0;
// while(i<array.length){
//     console.log(array[i]);
//     i++;
// }
// based on this while loop when condition is true at that point i must use it 


// here when a subject will come for interviwe first allow and then check
//  do{
//     console.log(array[i]);
//     i++;
//  }
//  while(i<array.length);

//  now i want to increse my qualities in programming how to calculate and how to write calculte logic and if i write the array of object if something come any calulation how to calcutle with array of object value



