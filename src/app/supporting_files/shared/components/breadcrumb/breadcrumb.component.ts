import { Location } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { GettersService } from '../../services/getters.service';

@Component({
  selector: 'lis-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss']
})
export class BreadcrumbComponent {


  public componentName: string | any;
  public moduleName: string | any;
  public moduleArray: any = [];
  @Input() licenseDays: number | null = null;

  public isTitleSet = false;
  public refreshUrl: any;
  public patientExplorerUrl: any;
  public testUrl: string = 'preferences/tests';
  public regexToMatchComponentName = /^HISTORY$/;
  constructor(private router: Router,
    private location: Location,
    private authService: AuthService,
    private gettersService: GettersService) {
  }

  ngDoCheck() {
    this.checkBreadCrumbTitle();
    if (typeof (this.gettersService.moduleName) == 'object') {
      this.moduleArray = this.gettersService.moduleName;
      this.moduleName = null;
    } else {
      this.moduleName = this.gettersService.moduleName;
      this.moduleArray = [];
    }

  }

  private checkBreadCrumbTitle() {
    if (isPresent(this.authService.getBreadCrumbTitle)) {
      this.isTitleSet = true;
      this.componentName = this.authService.getBreadCrumbTitle;
    } else {
      this.isTitleSet = false;
      this.componentName = this.gettersService.componentName;
    }
  }


  private getPreviousUrl(urlToRedirect: string) {
    this.redirectToExplorerWithLoading(urlToRedirect);
  }

  private redirectToExplorerWithLoading(redirectUrl: string) {
    this.router.navigateByUrl(this.refreshUrl, { skipLocationChange: true }).then(() =>
      this.router.navigate([redirectUrl])
    );
  }


  public setTitle(name: any) {
    if (isPresent(name)) {
      if (this.regexToMatchComponentName.test(this.componentName)) {
        return 'BLOCK / UNBLOCK HISTORY';
      } else {
        return this.componentName;
      }
    }
  }

  public isBreadcrumbBackBtnRequired(): any {
    let isBackButtonRequired: boolean;
    if (this.componentName === "Test Entry") {
      isBackButtonRequired = true;
      return isBackButtonRequired;
    }
    if (this.componentName === "RESULT-ENTRY") {
      isBackButtonRequired = true;
      return isBackButtonRequired;
    }
    if (this.componentName === "DELTA-CHECK") {
      isBackButtonRequired = true;
      return isBackButtonRequired;
    }
    if (isPresentAndHasValue(this.moduleArray)) {
      this.moduleArray.filter((routeData: any) => {
        switch (routeData['subComponentName']['label'].toLowerCase()) {
          case 'ADD TEST'.toLowerCase():
            isBackButtonRequired = false;
            break;
          case 'RESULT-ENTRY'.toLowerCase():
            isBackButtonRequired = false;
            break;
          default:
            isBackButtonRequired = true;
            break;
        }
      });
      return isBackButtonRequired!;
    }
  }

  public navigateByBreadcrumb(componentName: any) {

    this.location.back();
    return;
  }

  public locationBack() {
    switch (this.componentName) {
      case 'Add Test':
        this.getPreviousUrl(this.testUrl);
        break;
      case 'RESULT-ENTRY':
        this.location.back();
        break;
      case 'DELTA-CHECK':
        this.location.back();
        break;
      default:
        this.loadPatientExplorer();
        break;
    }
    this.authService.setBreadCrumbTitle = '';
    this.componentName = null;
  }

  private loadPatientExplorer() {
    if (this.moduleArray[0].subComponentName.label === 'PATIENT EXPLORER') {
      this.router.navigateByUrl(this.patientExplorerUrl, {
        state: {
          status: 'edit'
        }
      });
    } else {
      this.location.back();
    }
  }


}


export function isPresent(obj: any): boolean {
  return obj !== undefined && obj !== null && obj !== '';
}
export function isPresentAndHasValue(obj: any): boolean {
  return isPresent(obj) && obj.length > 0;
}