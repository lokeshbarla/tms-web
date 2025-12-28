import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LoadService } from '../../../../core/services/load.service';
import { Load } from '../../../../models/load.model';


@Component({
  selector: 'app-load-edit',
  templateUrl: './load-edit.component.html',
  styleUrls: ['./load-edit.component.css']
})
export class LoadEditComponent implements OnInit {

  load!: Load;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private service: LoadService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getById(id).subscribe({
      next: data => {
        this.load = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load load';
        this.loading = false;
      }
    });
  }

  update() {
    this.service.update(this.load.id!, this.load).subscribe({
      next: () => this.router.navigate(['/dashboard/loads']),
      error: () => this.error = 'Update failed'
    });
  }

  cancel() {
    this.router.navigate(['/dashboard/loads']);
  }
}
