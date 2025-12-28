import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ShipperService } from '../../../../core/services/shipper.service';
import { Shipper } from '../../../../models/shipper.model';


@Component({
  selector: 'app-shipper-edit',
  templateUrl: './shipper-edit.component.html',
  styleUrls: ['./shipper-edit.component.css']
})
export class ShipperEditComponent implements OnInit {

  shipper!: Shipper;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private service: ShipperService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getById(id).subscribe({
      next: data => {
        this.shipper = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load shipper';
        this.loading = false;
      }
    });
  }

  update() {
    this.service.update(this.shipper.id!, this.shipper).subscribe({
      next: () => this.router.navigate(['/dashboard/shippers']),
      error: () => this.error = 'Update failed'
    });
  }

  cancel() {
    this.router.navigate(['/dashboard/shippers']);
  }
}
