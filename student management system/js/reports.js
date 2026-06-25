
const students =
JSON.parse(
localStorage.getItem("students")
) || [];

/* GPA Chart */

const gpaRanges = {

"0-1":0,
"1-2":0,
"2-3":0,
"3-4":0

};

students.forEach(student=>{

let gpa =
Number(student.gpa);

if(gpa < 1){

gpaRanges["0-1"]++;

}

else if(gpa < 2){

gpaRanges["1-2"]++;

}

else if(gpa < 3){

gpaRanges["2-3"]++;

}

else{

gpaRanges["3-4"]++;

}

});

new Chart(

document.getElementById(
"gpaChart"
),

{

type:"bar",

data:{

labels:Object.keys(
gpaRanges
),

datasets:[{

label:"Students",

data:Object.values(
gpaRanges
)

}]

}

}

);

/* Department Chart */

let departments = {};

students.forEach(student=>{

if(
departments[
student.department
]
){

departments[
student.department
]++;

}

else{

departments[
student.department
] = 1;

}

});

new Chart(

document.getElementById(
"departmentChart"
),

{

type:"pie",

data:{

labels:Object.keys(
departments
),

datasets:[{

data:Object.values(
departments
)

}]

}

}

);