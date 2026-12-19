import { animate, style, transition, trigger } from '@angular/animations';
import { FocusKeyManager } from '@angular/cdk/a11y';
import { AfterViewInit, Component, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { FocusDirective } from 'src/app/supporting_files/shared/directives/focus-directive.directive';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MyErrorStateMatcher } from '../masters/base/error-state-matcher';
import { HttpErrorResponse, HttpParams } from '@angular/common/http';
import { InitService } from 'src/app/supporting_files/shared/util/init.service';
import { isPresent, showErrorMessage } from 'src/app/supporting_files/shared/util/raster-utils';
import { MatFormFieldControl } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { ThemeService } from 'src/app/supporting_files/shared/services/theme.service';
import { RoleService } from 'src/app/supporting_files/shared/services/role.service';
import { AuthService } from 'src/app/supporting_files/shared/services/auth/auth.service';
import { LicenseStatusComponent } from './license-status/license-status.component';
import { MatDialog } from '@angular/material/dialog';
import { LicenseService } from 'src/app/supporting_files/shared/services/license.service';
import { IdleTimeoutService } from 'src/app/supporting_files/shared/services/idle-timeout.service';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.scss'],
  animations: [
    trigger('loginAnimation', [
      transition(':enter', [
        style({ transform: 'scale(0)', opacity: 0 }),
        animate('300ms ease-in-out', style({ transform: 'scale(1)', opacity: 1 }))
      ]),
      transition(':leave', [
        style({ opacity: 1 }),
        animate('300ms ease-in-out', style({ opacity: 0 }))
      ])
    ])
  ]
})
export class SigninComponent implements AfterViewInit, OnInit {

  @ViewChild('loginNgForm') loginNgForm!: NgForm;
  @ViewChildren(FocusDirective) public focusValidators!: QueryList<FocusDirective>;
  public keyManager!: FocusKeyManager<FocusDirective>;
  public loginForm!: FormGroup;
  public hide = true;
  public isLoginError = false;
  public isServerError = false;
  public isInactive = false;
  public isLoginActive = true;
  public isLoaderActive = false;
  public capsOn = false;
  public formOnSubmit = false;
  public branchList: any[] = [];
  public organizationsList: any[] = [];
  public httpParam = new HttpParams();
  private branchMap = new Map();
  @ViewChildren(MatFormFieldControl) formControlCollections!: QueryList<MatInput | MatSelect>;
  public matcher = new MyErrorStateMatcher();

  constructor(
    private router: Router,
    private formBuilder: FormBuilder,
    private snackBar: MatSnackBar,
    private urlService: InitService,
    private matSnackBar: MatSnackBar,
    private roleService: RoleService,
    private coreApiService: HttpCoreApiService,
    private authService: AuthService,
    private themeService: ThemeService,
    private dialog: MatDialog,
    private idleTimeoutService: IdleTimeoutService,
    private licenseService: LicenseService
  ) {
    this.createFromGroup();

    if (this.authService.isLoggedIn()) {
      this.loadUserDetails();
    }
  }

  ngOnInit(): void {
    this.checkLicenseBeforeSignin();
  }

  ngAfterViewInit(): void {
    this.keyManager = new FocusKeyManager(this.focusValidators).withWrap();
  }

  public createFromGroup() {
    this.loginForm = this.formBuilder.group({
      username: [null, [Validators.required]],
      organizationId: [{ value: null, disabled: true }, [Validators.required]],
      branchId: [{ value: null, disabled: true }, [Validators.required]],
      password: [null, [Validators.required]],
      isRememberMe: [false]
    });
  }

  private findError(error: HttpErrorResponse) {
    if (isPresent(error.error.detail)) {
      if (error.error.detail.indexOf('Incorrect username or password') !== -1) {
        this.changeStaus(false, false, true);
      } else if (error.error.detail.indexOf('User is not active') !== -1) {
        this.changeStaus(false, true, false);
      } else {
        this.changeStaus(true, false, false);
      }
    } else if (isPresent(error.error.message)) {
      if (error.error.message.indexOf('Incorrect username or password') !== -1) {
        this.changeStaus(false, false, true);
      } else if (error.error.message.indexOf('User is not active') !== -1) {
        this.changeStaus(false, true, false);
      } else {
        this.changeStaus(true, false, false);
      }
    }
  }

  private changeStaus(serverError: boolean, inActive: boolean, loginError: boolean) {
    this.isServerError = serverError;
    this.isInactive = inActive;
    this.isLoginError = loginError;
    if (serverError) {
      showErrorMessage(this.snackBar, 'Problem while login');
    } else if (inActive) {
      showErrorMessage(this.snackBar, 'User is not active');
    } else if (loginError) {
      this.password.reset();
      showErrorMessage(this.snackBar, 'Username or Password is incorrect');
    }
  }

  
  login() {
    if (this.loginForm.valid) {
      const credentials = this.loginForm.value;
      this.formOnSubmit = true;
      const url = this.urlService.getBaseUrl() + 'api/token';

      this.coreApiService.save(url, credentials, (response: any) => {
        if (isPresent(response)) {
          localStorage.setItem('oauthToken', response.token);
          localStorage.setItem('loggedIn', 'true');
          this.idleTimeoutService.startWatching();
          
          localStorage.removeItem('licensePopupShouldShow');
          localStorage.removeItem('licensePopupAcknowledged');

          this.loadUserDetails();
        } else {
          showErrorMessage(this.snackBar, 'Problem while login');
        }
      }, (error) => {
        this.formOnSubmit = false;
        this.findError(error);
      });
    } else {
      this.focusInvalidField();
    }
  }

  checkLicenseBeforeSignin() {
    console.log("CHECKING LICENSE…");

    const url = lisBaseUrl + 'islicenseAvailable';

    this.isLoginActive = false;
    this.isLoaderActive = true;

    this.coreApiService.getOne(
      url,
      (response: any) => {
        console.log("LICENSE API RESPONSE =", response);

        if (response.licenseAvailable === true || response.licenseAvailable === "true") {

          console.log("LICENSE AVAILABLE → Showing Login");
          this.isLoginActive = true;
          this.isLoaderActive = false;

        } else {

          console.log("LICENSE NOT AVAILABLE → Redirecting");
          this.isLoaderActive = false;
          this.isLoginActive = false;

          this.router.navigate(['/login/license-creation']);
        }
      },
      (error: HttpErrorResponse) => {
        console.error("LICENSE CHECK ERROR =", error);

        this.isLoaderActive = false;
        this.isLoginActive = false;

        this.router.navigate(['/login/license-creation']);
      }
    );
  }



  public goToPatientLogin(): void {
    this.router.navigate(['/patient-login']);
  }

  public loadUserDetails() {
    const getUrl = lisBaseUrl + 'current-user';
    this.coreApiService.setTokenInHeaders();
    this.coreApiService.getOne(getUrl, (user: any) => {
      let roleList = user.authorities[1].authority;

      const roleRegex = /rolename=([^,\]]+)/g;
      const roles: string[] = [];

      let match;
      while ((match = roleRegex.exec(roleList)) !== null) {
        roles.push(match[1]);
      }
      localStorage.setItem('state', JSON.stringify(roles));
      localStorage.setItem('username', user.username);
      localStorage.setItem('loggedInUser', user.id);
      localStorage.setItem('themeColor', user.themeColor);
      localStorage.setItem('displayName', user.displayname);
      localStorage.setItem('department', user.department);
      localStorage.setItem('feedback', String(user.feedback));

      this.isLoginActive = false;
      this.isLoaderActive = true;

      this.router.navigateByUrl('dashboard/dashboard1').then(() => {
        this.triggerLicenseCheck(); 
      });

      this.themeService.initializeThemeColor();

    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    });
  }


  triggerLicenseCheck() {
    const url = lisBaseUrl + 'license-status';
    this.coreApiService.setTokenInHeaders();

    this.coreApiService.getOne(
      url,
      (days: number) => {
        
        console.log("DAYS RECEIVED FROM BACKEND =", days);
        localStorage.setItem('licenseDays', days.toString());
        this.licenseService.setLicenseDays(days);

        
        localStorage.setItem('licensePopupShouldShow', 'true');
        localStorage.setItem('licensePopupAcknowledged', 'false');

        
        if (days === 0) {
          this.dialog.open(LicenseStatusComponent, {
            width: '400px',
            disableClose: true,
            data: { days }
          });
        }
      },
      (error: HttpErrorResponse) => {
        console.error('Error checking license status', error);
      }
    );
  }

  // showLicensePopup(message: string) {
  //   this.dialog.open(LicenseStatusComponent, {
  //     width: '350px',
  //     data: { message },
  //     disableClose: true
  //   });
  // }

  private focusInvalidField() {
    this.formControlCollections['_results'].forEach((element: any) => {
      if (element.ngControl) {
        if (!element.ngControl.valid && element.required && !element.ngControl.disabled) {
          element.focus();
          return;
        }
      }
    });
  }

  public onClearUserName() {
    this.organizationsList = [];
    this.branchList = [];
    this.capsOn = false;
    this.loginNgForm.resetForm();
    this.keyManager.setActiveItem(0);
  }

  public rememberMe(isChecked: boolean) {
    if (isChecked) {
      const userName = btoa(this.username.value);
      const password = btoa(this.password.value);
      // store if you want
    } else {
      // clear if you want
    }
  }

  get username(): AbstractControl {
    return this.loginForm.get('username') as AbstractControl;
  }

  get organizationId(): AbstractControl {
    return this.loginForm.get('organizationId') as AbstractControl;
  }

  get branchId(): AbstractControl {
    return this.loginForm.get('branchId') as AbstractControl;
  }

  get password(): AbstractControl {
    return this.loginForm.get('password') as AbstractControl;
  }

  get isRememberMe(): AbstractControl {
    return this.loginForm.get('isRememberMe') as AbstractControl;
  }
}
