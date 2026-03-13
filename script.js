class Student {
    constructor(id,name,marks) {
        this.id = id;
        this.name = name;
        this.marks = marks;
    }
}

let students = [];

function addStudent() {
    let id = document.getElementById('id').value.trim();
    let name = document.getElementById('name').value.trim();
    let marks = document.getElementById('marks').value.trim();

    if(!id || !name || !marks){ alert("All fields required"); return; }
    if(students.some(s => s.id === id)){ alert("ID already exists"); return; }

    students.push(new Student(id,name,marks));
    displayStudents();
    clearForm();
}

function editStudent(id){
    let student = students.find(s => s.id===id);
    if(student){
        student.name = prompt("Enter new name", student.name) || student.name;
        student.marks = prompt("Enter new marks", student.marks) || student.marks;
        displayStudents();
    }
}

function deleteStudent(id){
    students = students.filter(s => s.id!==id);
    displayStudents();
}

function searchStudent(){
    let query = document.getElementById('search').value.toLowerCase();
    displayStudents(students.filter(s=>s.name.toLowerCase().includes(query)));
}

function displayStudents(arr=students){
    let table = document.getElementById('studentTable');
    table.innerHTML = `<tr><th>ID</th><th>Name</th><th>Marks</th><th>Actions</th></tr>`;
    arr.forEach(s=>{
        let row = table.insertRow();
        row.insertCell(0).innerText=s.id;
        row.insertCell(1).innerText=s.name;
        row.insertCell(2).innerText=s.marks;
        row.insertCell(3).innerHTML=`<button onclick="editStudent('${s.id}')">Edit</button>
                                     <button onclick="deleteStudent('${s.id}')">Delete</button>`;
    });
}

function clearForm(){
    document.getElementById('id').value='';
    document.getElementById('name').value='';
    document.getElementById('marks').value='';
}