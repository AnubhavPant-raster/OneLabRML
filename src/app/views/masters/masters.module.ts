import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MastersRoutingModule } from './masters-routing.module';
import { EquipmentsComponent } from './equipments/equipments.component';
import { MatCardModule } from '@angular/material/card';
import { A11yModule } from '@angular/cdk/a11y';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { NG_SCROLLBAR_OPTIONS, NgScrollbarModule } from 'ngx-scrollbar';
import { DepartmentsComponent } from './departments/departments.component';
import { AntibioticManagementComponent } from './antibiotic-management/antibiotic-management.component';
import { SampleTypesComponent } from './sample-types/sample-types.component';
import { ResampleReasonMgmtComponent } from './resample-reason-mgmt/resample-reason-mgmt.component';
import { MethodologyComponent } from './methodology/methodology.component';
import { ContainersComponent } from './containers/containers.component';
import { HttpClientModule } from '@angular/common/http';
import { TemplatesComponent } from './templates/templates.component';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatRadioModule } from '@angular/material/radio';
import { ColorPickerModule } from 'ngx-color-picker';
import { PriceBookEntryComponent } from './price-book-entry/price-book-entry.component';
import { TestsComponent } from './tests/tests.component';
import { DoctorComponent } from './doctor/doctor.component';
import { AddDoctorsComponent } from './doctor/add-doctors/add-doctors.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MaterialComponent } from './material/material.component';
import { MaterialMapTestComponent } from './material/material-map-test/material-map-test.component';
import { AddMethodologiesComponent } from './tests/add-methodologies/add-methodologies.component';
import { AddReferenceRangesComponent } from './tests/add-reference-ranges/add-reference-ranges.component';
import { TranslateModule } from '@ngx-translate/core';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { CompanyComponent } from './company/company.component';
import { AddCompanyComponent } from './company/add-company/add-company.component';
import { RiFlexLayoutModule } from 'ri-flex-layout';
import { MatSortModule } from '@angular/material/sort';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { SharedModule } from 'src/app/supporting_files/shared/shared.module';
import { MatDividerModule } from '@angular/material/divider';
import { TextFieldModule } from '@angular/cdk/text-field';
import { AddtestComponent } from './tests/addtest/addtest.component';
import { ChargeItemDialogComponent } from './material/charge-item-dialog/charge-item-dialog.component';
import { UserRolesComponent } from './user-roles/user-roles.component';
import { UserGroupComponent } from './user-group/user-group.component';
import { AddUserGroupComponent } from './user-group/add-user-group/add-user-group.component';
import { AddUserRoleComponent } from './user-roles/add-user-role/add-user-role.component';
import { LocationComponent } from './location/location.component';
import { PdfDialogComponentComponent } from '../../supporting_files/shared/components/pdf-dialog-component/pdf-dialog-component.component';
import { BillSequenceComponent } from './bill-sequence/bill-sequence.component';
import { AddBillSequenceComponent } from './bill-sequence/add-bill-sequence/add-bill-sequence.component';
import { DeviceComponent } from './device/device.component';
import { ApplicationConfigComponent } from './application-config/application-config.component';


@NgModule({
  declarations: [
    EquipmentsComponent,
    DepartmentsComponent,
    AntibioticManagementComponent,
    SampleTypesComponent,
    ResampleReasonMgmtComponent,
    MethodologyComponent,
    ContainersComponent,
    ChargeItemDialogComponent,
    TemplatesComponent,
    PriceBookEntryComponent,
    TestsComponent,
    DoctorComponent,
    AddDoctorsComponent,
    MaterialComponent,
    MaterialMapTestComponent,
    AddMethodologiesComponent,
    AddReferenceRangesComponent,
    CompanyComponent,
    AddCompanyComponent,
    AddtestComponent,
    UserRolesComponent,
    UserGroupComponent,
    AddUserGroupComponent,
    AddUserRoleComponent,
    LocationComponent,
    PdfDialogComponentComponent,
    BillSequenceComponent,
    AddBillSequenceComponent,
    DeviceComponent,
    ApplicationConfigComponent
  ],
  imports: [
    CommonModule,
    MastersRoutingModule,
    MatCardModule,
    A11yModule,
    RiFlexLayoutModule,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatCheckboxModule,
    MatButtonModule,
    MatPaginatorModule,
    MatTableModule,
    NgScrollbarModule,
    HttpClientModule,
    MatAutocompleteModule,
    MatRadioModule,
    ColorPickerModule,
    MatTooltipModule,
    MatDialogModule,
    MatSlideToggleModule,
    MatIconModule,
    MatFormFieldModule,
    TranslateModule,
    MatSnackBarModule,
    DragDropModule,
    MatSortModule,
    MatProgressBarModule,
    SharedModule,
    MatDividerModule,
    TextFieldModule
  ],
  providers: [
    {
      provide: NG_SCROLLBAR_OPTIONS,
      useValue: {
        scrollAuditTime: 20,
      }
    }

  ]
})
export class MastersModule { }
