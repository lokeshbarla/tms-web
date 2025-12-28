import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {  StudentService } from '../../../../core/services/student.service';
import { Student } from '../../../../models/student.model';


@Component({
  selector: 'app-student-view',
  templateUrl: './student-view.component.html',
  styleUrls: ['./student-view.component.css']
})
export class StudentViewComponent implements OnInit {

  student: Student | null = null;
  error = '';

  constructor(private route: ActivatedRoute, private studentService: StudentService) {}

  ngOnInit() {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.studentService.getById(id).subscribe({
      next: data => this.student = data,
      error: () => this.error = 'Failed to load student'
    });
  }
}
