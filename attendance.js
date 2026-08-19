let students = [];

function addStudent() {

    const studentId = document.getElementById("studentId").value;
    const studentName = document.getElementById("studentName").value;

    if (studentId === "" || studentName === "") {
        alert("Please enter the Student ID and Student Name.");
        return;
    }

    const student = {
        id: studentId,
        name: studentName
    };

    students.push(student);

    displayStudents();

    document.getElementById("studentId").value = "";
    document.getElementById("studentName").value = "";
}

function displayStudents() {

    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach((student, index) => {

        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${student.id}</td>
                <td>${student.name}</td>
            </tr>
        `;

        table.innerHTML += row;
    });
}