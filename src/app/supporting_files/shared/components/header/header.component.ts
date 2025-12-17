import { ChangeDetectorRef, Component, OnDestroy, ViewChild, ViewEncapsulation } from '@angular/core';
import { LayoutService } from '../../services/layout.service';
import { ThemeService } from '../../services/theme.service';
import { TranslateService } from '@ngx-translate/core';
import { UserProfileViewComponent } from '../user-profile-view/user-profile-view.component';
import { MatDialog } from '@angular/material/dialog';
import { MatMenuTrigger } from '@angular/material/menu';
import { LicenseComponent } from '../license/license.component';
import { LicenseService } from '../../services/license.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lis-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class HeaderComponent implements OnDestroy {

  @ViewChild(MatMenuTrigger) menuTrigger!: MatMenuTrigger;

  public layoutConf: any;
  public hexaValue!: string;
  public languageList = [
    { key: 'tamil', value: 'Tamil' },
    { key: 'en', value: 'English' }
  ];
  public isFullScreen = false;
  public isDarkTheme = false;
  public docElement!: HTMLElement;

  public licenseDays: number | null = null;
  private licenseSub?: Subscription;

  constructor(
    private layout: LayoutService,
    private changeDetectorRef: ChangeDetectorRef,
    public themeService: ThemeService,
    private matDialog: MatDialog,
    public translateService: TranslateService,
    private licenseService: LicenseService
  ) { }

  ngOnInit() {
    this.layoutConf = this.layout.layoutConf;
    this.docElement = document.documentElement;

    
    this.licenseSub = this.licenseService.days$.subscribe(days => {
      this.licenseDays = days;
      // console.log('HEADER LICENSE DAYS =', this.licenseDays);
      this.changeDetectorRef.markForCheck();
    });
  }

  ngOnDestroy() {
    this.licenseSub?.unsubscribe();
  }

  ngAfterViewInit() {
    this.changeDetectorRef.detectChanges();
  }

  public selectLanguage(language: string) {
    this.translateService.use(language);
  }

  toggleSidenav() {
    if (this.layoutConf.sidebarStyle === 'closed') {
      return this.layout.publishLayoutChange({
        sidebarStyle: 'full'
      });
    }
    this.layout.publishLayoutChange({
      sidebarStyle: 'closed'
    });
  }

  toggleCollapse() {
    if (this.layoutConf.sidebarStyle === 'compact') {
      return this.layout.publishLayoutChange({
        sidebarStyle: 'full'
      }, { transitionClass: true });
    }
    this.layout.publishLayoutChange({
      sidebarStyle: 'compact'
    }, { transitionClass: true });
  }

  public colorPickerChange(hexaValue: string) {
    if (hexaValue) {
      this.themeService.updateThemeForUser(hexaValue);
    }
  }

  public openUserProfilePopup() {
    this.matDialog.open(UserProfileViewComponent, {
      panelClass: 'user-profile-view-dialog',
      backdropClass: 'apply-back-drop'
    });
  }

  public openLicenseUpdate() {
    this.matDialog.open(LicenseComponent, {
      panelClass: 'user-profile-view-dialog',
      backdropClass: 'apply-back-drop'
    });
  }

  public toggleFullScreen() {
    if (!this.isFullScreen) {
      this.docElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
    this.isFullScreen = !this.isFullScreen;
  }

  public toggleTheme() {
    this.themeService.applyDarkOrLightTheme(this.isDarkTheme);
    this.isDarkTheme = !this.isDarkTheme;
  }
}
