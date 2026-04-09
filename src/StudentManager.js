import React,{useState} from "react";
import "./StudentManager.css";

function StudentManager()
{

const [students,setStudents] = useState([
{id:1,name:"Veronica",course:"CSE"},
{id:2,name:"Priyanka",course:"ECE"},
{id:3,name:"Yamm",course:"IT"},
{id:4,name:"Kiran",course:"AIML"},
{id:5,name:"Priyu",course:"DS"}
]);

const [newStudent,setNewStudent] = useState({
id:"",
name:"",
course:""
});

const handleChange=(e)=>
{
setNewStudent({
...newStudent,
[e.target.name]:e.target.value
});
};

const addStudent=()=>
{

// empty validation
if(!newStudent.id || !newStudent.name || !newStudent.course)
{
alert("Please fill all fields");
return;
}

// name validation (no numbers allowed)
const namePattern = /^[A-Za-z ]+$/;

if(!namePattern.test(newStudent.name))
{
alert("Name should contain only alphabets");
return;
}

// duplicate ID check
const exists = students.some(
student => student.id === Number(newStudent.id)
);

if(exists)
{
alert("ID already exists");
return;
}

// add student
setStudents([
...students,
{
id:Number(newStudent.id),
name:newStudent.name,
course:newStudent.course
}
]);

// clear inputs
setNewStudent({
id:"",
name:"",
course:""
});

};

const deleteStudent=(id)=>
{
setStudents(
students.filter(student=>student.id!==id)
);
};

return(

<div className="container">

<h2>Student Manager</h2>

<input
type="number"
name="id"
placeholder="Enter ID"
value={newStudent.id}
onChange={handleChange}
/>

<input
type="text"
name="name"
placeholder="Enter Name"
value={newStudent.name}
onChange={handleChange}
/>

<input
type="text"
name="course"
placeholder="Enter Course"
value={newStudent.course}
onChange={handleChange}
/>

<button onClick={addStudent}>
Add Student
</button>

{students.length===0 ?

<p>No students available</p>

:

<table>

<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Course</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{students.map((student)=>(

<tr key={student.id}>

<td>{student.id}</td>
<td>{student.name}</td>
<td>{student.course}</td>

<td>

<button
className="delete"
onClick={()=>deleteStudent(student.id)}
>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

}

</div>

);

}

export default StudentManager;