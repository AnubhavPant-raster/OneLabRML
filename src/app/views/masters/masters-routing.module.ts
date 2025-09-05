import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EquipmentsComponent } from './equipments/equipments.component';
import { SampleTypesComponent } from './sample-types/sample-types.component';
import { DepartmentsComponent } from './departments/departments.component';
import { AntibioticManagementComponent } from './antibiotic-management/antibiotic-management.component';
import { MethodologyComponent } from './methodology/methodology.component';
import { ResampleReasonMgmtComponent } from './resample-reason-mgmt/resample-reason-mgmt.component';
import { ContainersComponent } from './containers/containers.component';
import { TemplatesComponent } from './templates/templates.component';
import { PriceBookEntryComponent } from './price-book-entry/price-book-entry.component';
import { TestsComponent } from './tests/tests.component';
import { DoctorComponent } from './doctor/doctor.component';
import { MaterialComponent } from './material/material.component';
import { CompanyComponent } from './company/company.component';
import { AddtestComponent } from './tests/addtest/addtest.component';
import { UserRolesComponent } from './user-roles/user-roles.component';
import { UserGroupComponent } from './user-group/user-group.component';
import { LocationComponent } from './location/location.component';
import { AuthGuard } from 'src/app/supporting_files/shared/services/auth/auth.guard';
import { BillSequenceComponent } from './bill-sequence/bill-sequence.component';
import { DeviceComponent } from './device/device.component';
import { ApplicationConfigComponent } from './application-config/application-config.component';



const MASTER_ROUTES: Routes = [
  {
    path: '',
    children: [
      {
        path: 'equipments',
        component: EquipmentsComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'EQUIPMENTS',
          moduleName: 'Preferences'
        }
      },
      {
        path: 'sample-types',
        component: SampleTypesComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'SAMPLE-TYPES',
          moduleName: 'Preferences'
        }
      },
      {
        path: 'departments',
        component: DepartmentsComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'DEPARTMENTS',
          moduleName: 'Preferences'
        }
      },
      {
        path: 'antibiotic-management',
        component: AntibioticManagementComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'DEPARTMENTS',
          moduleName: 'Preferences'
        }
      },
      {
        path: 'methodology',
        component: MethodologyComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'METHODOLOGY',
          moduleName: 'Preferences'
        }
      },
      {
        path: 'resample-reason',
        component: ResampleReasonMgmtComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'RESAMPLE-REASON',
          moduleName: 'Preferences'
        }
      },
      {
        path: 'containers',
        component: ContainersComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'CONTAINERS',
          moduleName: 'Preferences'
        }
      },
      {
        path: 'templates',
        component: TemplatesComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'TEMPLATES',
          moduleName: 'Preferences'
        }
      },
      {
        path: 'price-book-entry',
        component: PriceBookEntryComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'PRICE-BOOK-ENTRY',
          moduleName: 'Preferences'
        }
      },
      {
        path: 'tests',
        component: TestsComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'TEST',
          moduleName: 'Preferences'
        },
        children: [
          {
            path: 'add-test',
            component: AddtestComponent,
            canActivate: [AuthGuard],
            data: {
              componentName: 'Test Entry',
              moduleName: [{
                subModuleName: 'Preferences',
                subComponentName: {
                  label: 'Test',
                  url: 'tests/add-test',
                  isReloadRequired: true,
                }
              }]
            }
          },

        ]
      },
      {
        path: "materials",
        component: MaterialComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: "MATERIALS",
          moduleName: "Preferences"
        },
        children: [
          {
            path: '',
            data: {
              componentName: 'MATERIALS',
              moduleName: 'Preferences'
            },
            children: [

            ],
          }
        ]
      },
      {
        path: 'doctors',
        component: DoctorComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'DOCTORS',
          moduleName: 'Preferences'
        }
      },
      {
        path: 'company',
        component: CompanyComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'COMPANY',
          moduleName: 'Preferences'
        }
      },
      {
        path: 'location',
        component: LocationComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'LOCATION',
          moduleName: 'Preferences'
        }
      },
      {
        path: 'user-role',
        component: UserRolesComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'USER ROLE',
          moduleName: 'Preferences'
        }
      },
      {
        path: 'user-group',
        component: UserGroupComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'USER GROUP',
          moduleName: 'Preferences'
        }
      },
      {
        path: 'bill-sequence',
        component: BillSequenceComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'BILL SEQUENCE',
          moduleName: 'Preferences'
        }
      },
      {
        path: 'devices',
        component: DeviceComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'DEVICES',
          moduleName: 'Preferences'
        }
      },
      {
        path: 'app-config',
        component: ApplicationConfigComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'APP CONFIGURATION',
          moduleName: 'Preferences'
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(MASTER_ROUTES)],
  exports: [RouterModule]
})
export class MastersRoutingModule { }
