import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginLayoutComponent } from './components/layouts/login-layout/login-layout.component';
import { MainLayoutComponent } from './components/layouts/main-layout/main-layout.component';
import { RouterModule } from '@angular/router';
import { SidenavContainerComponent } from './components/sidenav-container/sidenav-container.component';
import { SidenavComponent } from './components/sidenav/sidenav.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatIconModule } from '@angular/material/icon';
import { BreadcrumbComponent } from './components/breadcrumb/breadcrumb.component';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatRippleModule } from '@angular/material/core';
import { AppDropdownDirective } from './directives/dropdown.directive';
import { DropdownAnchorDirective } from './directives/dropdown-anchor.directive';
import { DropdownLinkDirective } from './directives/dropdown-link.directive';
import { MatBadgeModule } from '@angular/material/badge';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { IsEllipsisActiveDirective } from './directives/isEllipsisActive.directive';
import { LayoutService } from './services/layout.service';
import { ThemeService } from './services/theme.service';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { ColorPickerModule } from 'ngx-color-picker';
import { MatTooltipModule } from '@angular/material/tooltip';
import { GettersService } from './services/getters.service';
import { AuthService } from './services/auth/auth.service';
import { TranslateModule } from '@ngx-translate/core';
import { UserProfileViewComponent } from './components/user-profile-view/user-profile-view.component';
import { MatDialogModule } from '@angular/material/dialog';
import { RiFlexLayoutModule } from 'ri-flex-layout';
import { FocusDirective } from './directives/focus-directive.directive';
import { RowHighlightDirective } from './directives/row-highlight.directive';
import { DeletePopupComponent } from './components/delete-popup/delete-popup.component';
import { DecimalNumberDirective } from './directives/decimal-number-directive.directive';
import { LabSelectOptionScrollDirective } from './directives/lab-select-option-scroll.directive';
import { AlertPopupComponent } from './components/alert-popup/alert-popup.component';
import { NoItemsFoundComponent } from './components/no-items-found/no-items-found.component';
import { IsPresentPipe } from './pipes/is-present.pipe';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ConfirmationDialogComponent } from './components/confirmation-dialog/confirmation-dialog.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DateFormatPipe } from './pipes/date-format.pipe';
import { DashboardCardColourDirective } from './directives/dashboard-card-colour.directive';
import { A11yModule } from '@angular/cdk/a11y';
import { ChangePasswordComponent } from 'src/app/views/masters/user-roles/change-password/change-password.component';
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';
import { CustomDatePipe } from './pipes/custom-date-pipe.pipe';
import { InrFormatDirective } from './directives/inr-format.directive';
import { LicenseComponent } from './components/license/license.component';
import { RoleBasedDirective } from './directives/role-based.directive';
import { DynamicParamComponent } from './components/dynamic-param/dynamic-param.component';
import { SessionsModule } from '../sessions/sessions.module';
import { ExportFileProcessCardComponent } from './components/export-file-process-card/export-file-process-card.component';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { DashboardRefreshedTimePipe } from './pipes/dashboard-refreshed-time.pipe';
import { LogoutFeedbackDialogComponent } from './components/logout-feedback-dialog/logout-feedback-dialog.component';



const classesToinclude = [
  // Components
  LoginLayoutComponent,
  UserProfileViewComponent,
  NoItemsFoundComponent,
  LoadingSpinnerComponent,
  DynamicParamComponent,
  ExportFileProcessCardComponent,
  DeletePopupComponent,
  ConfirmationDialogComponent,
  ChangePasswordComponent,

  // Directives
  AppDropdownDirective,
  DropdownAnchorDirective,
  DropdownLinkDirective,
  IsEllipsisActiveDirective,
  RowHighlightDirective,
  DecimalNumberDirective,
  LabSelectOptionScrollDirective,
  DashboardCardColourDirective,
  RoleBasedDirective,
  InrFormatDirective,

  // Pipes
  DateFormatPipe,
  IsPresentPipe,
  CustomDatePipe,
  DashboardRefreshedTimePipe
];


@NgModule({
  declarations: [
    ...classesToinclude,
    MainLayoutComponent,
    SidenavContainerComponent,
    SidenavComponent,
    HeaderComponent,
    FooterComponent,
    BreadcrumbComponent,
    FocusDirective,
    DeletePopupComponent,
    ConfirmationDialogComponent,
    AlertPopupComponent,
    ChangePasswordComponent,
    LicenseComponent,
    LogoutFeedbackDialogComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    MatSidenavModule,
    MatFormFieldModule,
    MatSelectModule,
    MatMenuModule,
    MatDividerModule,
    MatAutocompleteModule,
    MatIconModule,
    MatInputModule,
    MatButtonModule,
    MatRippleModule,
    MatBadgeModule,
    NgScrollbarModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatCardModule,
    ColorPickerModule,
    MatTooltipModule,
    TranslateModule,
    MatDialogModule,
    RiFlexLayoutModule,
    MatProgressSpinnerModule,
    FormsModule,
    ReactiveFormsModule,
    A11yModule,
    NgScrollbarModule,
    SessionsModule,
    MatProgressBarModule
  ],
  exports: [
    ...classesToinclude,
    RiFlexLayoutModule,
    NgScrollbarModule,
    BreadcrumbComponent,
    TranslateModule,
    FocusDirective,
    SessionsModule,
  ],
  providers: [
    LayoutService,
    ThemeService,
    GettersService,
    AuthService,
    IsPresentPipe
  ]
})
export class SharedModule { }
