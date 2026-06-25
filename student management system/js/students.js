
let students =
JSON.parse(
localStorage.getItem("students")
) || [];

let editIndex = -1;

const form =
document.getElementById("studentForm");

const table =
document.getElementById("studentsTable");

const search =
document.getElementById("searchInput");

renderStudents();

form.addEventListener(
"submit",
function(e){

e.preventDefault();

let name =
document.getElementById("name").value;

let age =
document.getElementById("age").value;

let department =
document.getElementById("department").value;

let gpa =
document.getElementById("gpa").value;

let student = {

name,
age,
department,
gpa

};

if(editIndex === -1){

students.push(student);

}else{

students[editIndex] =
student;

editIndex = -1;

}

saveData();

renderStudents();

form.reset();

}
);

function renderStudents(
list = students
){

table.innerHTML = "";

list.forEach(
(student,index)=>{

table.innerHTML += 

<tr>

<td>${student.name}</td>

<td>${student.age}</td>

<td>${student.department}</td>

<td>${student.gpa}</td>

<td>

<button
class="btn btn-warning btn-sm"
onclick="editStudent(${index})">

Edit

</button>

<button
class="btn btn-danger btn-sm"
onclick="deleteStudent(${index})">

Delete

</button>

</td>

</tr>

;

}
);

}

function deleteStudent(index){

if(confirm("Delete Student?")){

students.splice(index,1);

saveData();

renderStudents();

}

}

function editStudent(index){

document.getElementById("name")
.value =
students[index].name;

document.getElementById("age")
.value =
students[index].age;

document.getElementById("department")
.value =
students[index].department;

document.getElementById("gpa")
.value =
students[index].gpa;

editIndex = index;

}

search.addEventListener(
"keyup",
function(){

let value =
this.value.toLowerCase();

let filtered =
students.filter(student =>

student.name
.toLowerCase()
.includes(value)

||

student.department
.toLowerCase()
.includes(value)

);

renderStudents(filtered);

}
);

function saveData(){

localStorage.setItem(
"students",
JSON.stringify(students)
);

}

function exportCSV(){

let csv =
"Name,Age,Department,GPA\n";

students.forEach(student=>{

csv +=

${student.name},
${student.age},
${student.department},
${student.gpa}\n;

});

let blob =
new Blob(
[csv],
{
type:"text/csv"
}
);

let link =
document.createElement("a");

link.href =
URL.createObjectURL(blob);

link.download =
"students.csv";

link.click();

}