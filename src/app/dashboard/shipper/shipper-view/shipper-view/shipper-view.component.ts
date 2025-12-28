import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ShipperService } from '../../../../core/services/shipper.service';
import { Shipper } from '../../../../models/shipper.model';


@Component({
  selector: 'app-shipper-view',
  templateUrl: './shipper-view.component.html',
  styleUrls: ['./shipper-view.component.css']
})
export class ShipperViewComponent implements OnInit {

  shipper!: Shipper;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private service: ShipperService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getById(id).subscribe(data => {
      this.shipper = data;
      this.loading = false;
    });
  }

  back() {
    this.router.navigate(['/dashboard/shippers']);
  }
}
