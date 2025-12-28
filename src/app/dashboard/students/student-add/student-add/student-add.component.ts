import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {  StudentService } from '../../../../core/services/student.service';
import { Student } from '../../../../models/student.model';

@Component({
  selector: 'app-student-add',
  templateUrl: './student-add.component.html',
  styleUrls: ['./student-add.component.css']
})
export class StudentAddComponent {

  student: Student = { id: 0, name: '', email: '', phone: '' };
  error = '';
  loading = false;

  constructor(private router: Router, private studentService: StudentService) {}

 saveStudent() {
  if (!this.student.name || !this.student.email || !this.student.phone) {
    this.error = 'All fields are required';
    return;
  }

  this.loading = true;
  this.studentService.add(this.student).subscribe({
    next: (savedStudent) => {
      console.log('Saved student:', savedStudent);
      this.loading = false;
      this.router.navigate(['/dashboard/students'], { state: { newStudent: savedStudent } });
    },
    error: (err) => {
      console.error('Add student error:', err);
      this.error = 'Failed to add student';
      this.loading = false;
    }
  });
}


}
