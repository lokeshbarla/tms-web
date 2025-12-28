import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import {  StudentService } from '../../../../core/services/student.service';
import { Student } from '../../../../models/student.model';


@Component({
  selector: 'app-student-edit',
  templateUrl: './student-edit.component.html',
  styleUrls: ['./student-edit.component.css']
})
export class StudentEditComponent implements OnInit {

  student: Student = { id: 0, name: '', email: '', phone: '' };
  loading = false;
  error = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private studentService: StudentService
  ) {}

  ngOnInit() {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.studentService.getById(id).subscribe({
      next: data => this.student = data,
      error: () => this.error = 'Failed to load student'
    });
  }

  updateStudent() {
    this.loading = true;
    this.studentService.update(this.student.id, this.student).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/dashboard/students']);
      },
      error: () => {
        this.error = 'Failed to update student';
        this.loading = false;
      }
    });
  }
}
