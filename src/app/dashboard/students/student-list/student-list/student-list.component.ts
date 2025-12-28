import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StudentService } from '../../../../core/services/student.service';
import { Student } from '../../../../models/student.model';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {

  students: Student[] = [];
  allStudents: Student[] = [];
  searchText: string = '';
  loading = false;
  error = '';

  constructor(private router: Router, private studentService: StudentService) {}

  ngOnInit() {
    this.loadStudents();

    // Check if a new student was added via navigation state
    const newStudent = history.state.newStudent;
    if (newStudent) {
      this.students.push(newStudent);
    }
  }

  loadStudents() {
    this.loading = true;
    this.studentService.getAll().subscribe({
      next: (data) => {
        this.students = data;
        this.allStudents=data;
        this.loading = false;

      },
      error: (err) => {
        this.error = 'Failed to load students';
        this.loading = false;
      }
    });
  }

  addStudent() { this.router.navigate(['/dashboard/students/add']); }
  editStudent(id: number) { this.router.navigate([`/dashboard/students/edit/${id}`]); }
  viewStudent(id: number) { this.router.navigate([`/dashboard/students/view/${id}`]); }

  deleteStudent(id: number) {
    if(confirm('Are you sure you want to delete this student?')) {
      this.studentService.delete(id).subscribe({
        next: () => this.loadStudents(),
        error: () => alert('Failed to delete student')
      });
    }
  }

  onSearchChange(): void {
    const term = this.searchText.toLowerCase().trim();
    if (!term) {
      this.students = [...this.allStudents];
      return;
    }
    this.students = this.allStudents.filter(
      s =>
        s.name.toLowerCase().includes(term) ||
        s.id?.toString() === term
    );
  }
}
