
// Load Students

let students =
JSON.parse(
localStorage.getItem("students")
) || [];

// Statistics

document.getElementById("totalStudents")
.innerText = students.length;

// Departments Count

let departments =
new Set(
students.map(
student => student.department
)
);

document.getElementById(
"departmentsCount"
).innerText =
departments.size;

// Average GPA

let totalGpa = 0;

students.forEach(student=>{

totalGpa += Number(student.gpa);

});

let average =
students.length
?
(totalGpa / students.length).toFixed(2)
:
0;

document.getElementById(
"averageGPA"
).innerText =
average;

// Top Students

let topStudents =
students.filter(
student => student.gpa >= 3.5
);

document.getElementById(
"topStudents"
).innerText =
topStudents.length;

// Recent Students Table

let recentTable =
document.getElementById(
"recentStudents"
);

students.slice(-5).reverse()
.forEach(student=>{

recentTable.innerHTML += 

<tr>
<td>${student.name}</td>
<td>${student.department}</td>
<td>${student.age}</td>
<td>${student.gpa}</td>
</tr>

;

});

// Dark Mode

let darkBtn =
document.getElementById(
"darkModeBtn"
);

darkBtn.addEventListener(
"click",
()=>{

document.body.classList.toggle(
"dark-mode"
);

}
);

// Charts

const chartCtx =
document.getElementById(
'studentChart'
);

new Chart(chartCtx, {

type:'bar',

data:{

labels:[
'Students',
'Departments',
'Top Students'
],

datasets:[{

label:'Statistics',

data:[
students.length,
departments.size,
topStudents.length
]

}]

}

});

// Department Chart

const depCtx =
document.getElementById(
'departmentChart'
);

let depNames = [];
let depCounts = [];

departments.forEach(dep=>{

depNames.push(dep);

depCounts.push(

students.filter(
s => s.department === dep
).length

);

});

new Chart(depCtx, {

type:'pie',

data:{

labels:depNames,

datasets:[{

data:depCounts

}]

}

});