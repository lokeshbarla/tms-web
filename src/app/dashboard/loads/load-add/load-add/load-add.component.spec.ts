import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoadAddComponent } from './load-add.component';

describe('LoadAddComponent', () => {
  let component: LoadAddComponent;
  let fixture: ComponentFixture<LoadAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoadAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LoadAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
