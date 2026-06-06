import { Student } from "../models/students";

export class StudentService{
    private students : Student[] = [];

    //create
    addStudent(student : Student) : void {
      this.students.push(student);
    }
    //read
    getAllStudent():Student[] {
      return this.students;
    } 
    
    //getByID
    getStudentById(id:number): Student | undefined {
        return this.students.find(s => s.id === id)
    }  

    //update 
    updateStudent(id:number , updated : Partial<Student>):void{
         const student = this.students.find(s => s.id === id)  ;
         if(student){
            Object.assign(student , updated)
         }

    }

    //delete
    deleteStudent(id:number):void{
          this.students.filter(s => s . id !==id)
    }

}