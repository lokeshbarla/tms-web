import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShipperViewComponent } from './shipper-view.component';

describe('ShipperViewComponent', () => {
  let component: ShipperViewComponent;
  let fixture: ComponentFixture<ShipperViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ShipperViewComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ShipperViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
