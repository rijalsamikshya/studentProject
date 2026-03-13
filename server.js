const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.json());

const DATA_FILE = 'students.json';

let students = fs.existsSync(DATA_FILE) ? JSON.parse(fs.readFileSync(DATA_FILE)) : [];

// Get all students
app.get('/students',(req,res)=>res.json(students));

// Add new student
app.post('/students',(req,res)=>{
    let {id,name,marks} = req.body;
    if(students.some(s=>s.id===id)) return res.status(400).json({message:"ID exists"});
    students.push({id,name,marks});
    fs.writeFileSync(DATA_FILE,JSON.stringify(students,null,2));
    res.json({message:"Student added"});
});

// Update student
app.put('/students/:id',(req,res)=>{
    let student = students.find(s=>s.id===req.params.id);
    if(!student) return res.status(404).json({message:"Not found"});
    student.name=req.body.name||student.name;
    student.marks=req.body.marks||student.marks;
    fs.writeFileSync(DATA_FILE,JSON.stringify(students,null,2));
    res.json({message:"Student updated"});
});

// Delete student
app.delete('/students/:id',(req,res)=>{
    students=students.filter(s=>s.id!==req.params.id);
    fs.writeFileSync(DATA_FILE,JSON.stringify(students,null,2));
    res.json({message:"Student deleted"});
});

app.listen(3000,()=>console.log("Server running at http://localhost:3000"));