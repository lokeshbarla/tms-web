import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoadService } from '../../../../core/services/load.service';
import { Load } from '../../../../models/load.model';

@Component({
  selector: 'app-load-add',
  templateUrl: './load-add.component.html',
  styleUrls: ['./load-add.component.css']
})
export class LoadAddComponent {

  load: Load = {
    loadName: '',
    origin: '',
    destination: '',
    weight: 0,
    status: ''
  };

  loading = false;
  error = '';

  constructor(private service: LoadService, private router: Router) {}

  saveLoad() {
    this.error = '';

    // Validation: check all fields
    if (!this.load.loadName || !this.load.origin || !this.load.destination || !this.load.weight || !this.load.status) {
      this.error = 'All fields are required';
      return; // stop submission
    }

    this.loading = true;

    this.service.add(this.load).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/dashboard/loads']);
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Failed to save load. Please try again.';
        console.error(err);
      }
    });
  }
}
