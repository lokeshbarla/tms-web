import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadService } from '../../../../core/services/load.service';
import { Load } from '../../../../models/load.model';

@Component({
  selector: 'app-load-list',
  templateUrl: './load-list.component.html',
  styleUrls: ['./load-list.component.css']
})
export class LoadListComponent implements OnInit {

  loads: Load[] = [];
  allLoads: Load[] = [];
  searchText = '';
  loading = false;
  error = '';

  constructor(private service: LoadService, private router: Router) {}

  ngOnInit(): void {
    this.loadLoads();
  }

  loadLoads() {
    this.loading = true;
    this.service.getAll().subscribe({
      next: (data) => {
        this.loads = data;
        this.allLoads = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load loads';
        this.loading = false;
      }
    });
  }

  add() {
    this.router.navigate(['/dashboard/loads/add']);
  }

  edit(id: number) {
    this.router.navigate(['/dashboard/loads/edit', id]);
  }

  view(id: number) {
    this.router.navigate(['/dashboard/loads/view', id]);
  }

  delete(id: number) {
    if (confirm('Delete load?')) {
      this.service.delete(id).subscribe(() => this.loadLoads());
    }
  }

  onSearchChange(): void {
    const term = this.searchText.toLowerCase().trim();

    if (!term) {
      this.loads = [...this.allLoads];
      return;
    }

    this.loads = this.allLoads.filter(
      l =>
        l.loadName.toLowerCase().includes(term) ||
        l.origin.toLowerCase().includes(term) ||
        l.destination.toLowerCase().includes(term) ||
        l.id?.toString() === term
    );
  }
}
