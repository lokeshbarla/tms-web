import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '../core/guards/auth.guard';

import { DashboardComponent } from './dashboard.component';
import { StudentListComponent } from './students/student-list/student-list/student-list.component';
import { StudentAddComponent } from './students/student-add/student-add/student-add.component';
import { StudentEditComponent } from './students/student-edit/student-edit/student-edit.component';
import { StudentViewComponent } from './students/student-view/student-view/student-view.component';
import { ShipperListComponent } from './shipper/shipper-list/shipper-list/shipper-list.component';
import { ShipperAddComponent } from './shipper/shipper-add/shipper-add/shipper-add.component';
import { ShipperEditComponent } from './shipper/shipper-edit/shipper-edit/shipper-edit.component';
import { ShipperViewComponent } from './shipper/shipper-view/shipper-view/shipper-view.component';
import { LoadAddComponent } from './loads/load-add/load-add/load-add.component';
import { LoadEditComponent } from './loads/load-edit/load-edit/load-edit.component';
import { LoadListComponent } from './loads/load-list/load-list/load-list.component';
import { LoadViewComponent } from './loads/load-view/load-view/load-view.component';

// Future components
// import { ShipperComponent } from './shippers/shipper.component';
// import { LoadComponent } from './loads/load.component';

const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'students', component: StudentListComponent },
      { path: 'students/add', component: StudentAddComponent },
      { path: 'students/edit/:id', component: StudentEditComponent },
      { path: 'students/view/:id', component: StudentViewComponent },

  
       { path: 'shippers', component: ShipperListComponent },
       { path: 'shippers/add', component: ShipperAddComponent },
      { path: 'shippers/edit/:id', component: ShipperEditComponent },
      { path: 'shippers/view/:id', component: ShipperViewComponent },

       // LOADS
      { path: 'loads', component: LoadListComponent },
      { path: 'loads/add', component: LoadAddComponent },
      { path: 'loads/edit/:id', component: LoadEditComponent },
      { path: 'loads/view/:id', component: LoadViewComponent },

      // default page
      { path: '', redirectTo: 'students', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule {}
