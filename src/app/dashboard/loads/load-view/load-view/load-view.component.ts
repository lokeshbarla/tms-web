import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LoadService } from '../../../../core/services/load.service';
import { Load } from '../../../../models/load.model';


@Component({
  selector: 'app-load-view',
  templateUrl: './load-view.component.html',
  styleUrls: ['./load-view.component.css']
})
export class LoadViewComponent implements OnInit {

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
        this.error = 'Failed to load load details';
        this.loading = false;
      }
    });
  }

  back() {
    this.router.navigate(['/dashboard/loads']);
  }
}
