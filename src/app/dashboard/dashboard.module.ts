import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { FooterComponent } from './footer/footer/footer.component';
import { HeaderComponent } from './header/header/header.component';
import { SidebarComponent } from './sidebar/sidebar/sidebar.component';
import { StudentAddComponent } from './students/student-add/student-add/student-add.component';
import { StudentEditComponent } from './students/student-edit/student-edit/student-edit.component';
import { StudentListComponent } from './students/student-list/student-list/student-list.component';
import { StudentViewComponent } from './students/student-view/student-view/student-view.component';

import { ShipperAddComponent } from './shipper/shipper-add/shipper-add/shipper-add.component';
import { ShipperEditComponent } from './shipper/shipper-edit/shipper-edit/shipper-edit.component';
import { ShipperViewComponent } from './shipper/shipper-view/shipper-view/shipper-view.component';
import { ShipperListComponent } from './shipper/shipper-list/shipper-list/shipper-list.component';
import { LoadListComponent } from './loads/load-list/load-list/load-list.component';
import { LoadAddComponent } from './loads/load-add/load-add/load-add.component';
import { LoadEditComponent } from './loads/load-edit/load-edit/load-edit.component';
import { LoadViewComponent } from './loads/load-view/load-view/load-view.component';


@NgModule({
  declarations: [
    DashboardComponent,
    HeaderComponent,
    SidebarComponent,
    FooterComponent,
    StudentListComponent,
    StudentAddComponent,
    StudentEditComponent,
    StudentViewComponent,
    ShipperListComponent,
    ShipperAddComponent,
    ShipperEditComponent,
    ShipperViewComponent,
    LoadListComponent,
    LoadAddComponent,
    LoadEditComponent,
    LoadViewComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    DashboardRoutingModule
  ]
})
export class DashboardModule {}
