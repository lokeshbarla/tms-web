import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ShipperService } from '../../../../core/services/shipper.service';
import { Shipper } from '../../../../models/shipper.model';

@Component({
  selector: 'app-shipper-list',
  templateUrl: './shipper-list.component.html',
  styleUrls: ['./shipper-list.component.css']
})
export class ShipperListComponent implements OnInit {

  shippers: Shipper[] = [];
  allShippers: Shipper[] = [];
  searchText = '';
  loading = false;
  error = '';
  success = '';

  constructor(private service: ShipperService, private router: Router) {}

  ngOnInit() {
    this.loadShippers();
  }

  loadShippers() {
    this.loading = true;
    this.service.getAll().subscribe({
      next: (data) => {
        this.shippers = data;
        this.allShippers = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load shippers';
        this.loading = false;
        console.error(err);
      }
    });
  }

  add() { this.router.navigate(['/dashboard/shippers/add']); }
  edit(id: number) { this.router.navigate(['/dashboard/shippers/edit', id]); }
  view(id: number) { this.router.navigate(['/dashboard/shippers/view', id]); }

  delete(id: number) {
    if(confirm('Delete shipper?')) {
      this.service.delete(id).subscribe(() => {
        this.success = 'Shipper deleted successfully';
        this.loadShippers();
        setTimeout(() => this.success = '', 3000);
      });
    }
  }

  onSearchChange() {
    const term = this.searchText.toLowerCase().trim();
    if (!term) {
      this.shippers = [...this.allShippers];
      return;
    }
    this.shippers = this.allShippers.filter(
      s => s.companyName.toLowerCase().includes(term) || s.id?.toString() === term
    );
  }

}
