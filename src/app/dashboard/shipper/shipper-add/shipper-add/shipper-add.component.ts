import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ShipperService } from '../../../../core/services/shipper.service';
import { Shipper } from '../../../../models/shipper.model';

@Component({
  selector: 'app-shipper-add',
  templateUrl: './shipper-add.component.html',
  styleUrls: ['./shipper-add.component.css']
})
export class ShipperAddComponent {

  shipper: Shipper = {
    companyName: '',
    contactPerson: '',
    email: '',
    phone: ''
  };

  loading = false;
  error = '';

  constructor(private service: ShipperService, private router: Router) {}

  saveShipper() {
    this.error = '';

    // Validation: all fields required
    if (!this.shipper.companyName || !this.shipper.contactPerson || !this.shipper.email || !this.shipper.phone) {
      this.error = 'All fields are required';
      return; // stop submission
    }

    this.loading = true;

    this.service.add(this.shipper).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/dashboard/shippers']); // navigate after save
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Failed to save shipper. Please try again.';
        console.error(err);
      }
    });
  }
}
