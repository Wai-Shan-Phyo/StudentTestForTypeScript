import { StudentService } from "./services/student.service";

const service = new StudentService;
// CREATE students
service.addStudent({ id: 1, student_name: "Aung Aung", age: 20 });
service.addStudent({ id: 2, student_name: "Su Su", age: 22, email: "susu@gmail.com" });

// READ ALL
console.log("All Students:", service.getAllStudent);

// UPDATE
service.updateStudent(1, { age: 21 });

// READ ONE
console.log("Student 1:", service.getStudentById(1));

// DELETE
service.deleteStudent(2);

console.log("After delete:", service.getAllStudent);