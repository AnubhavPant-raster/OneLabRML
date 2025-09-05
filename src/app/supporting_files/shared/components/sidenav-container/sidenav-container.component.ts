import { AfterViewInit, Component, HostListener, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { LayoutService } from '../../services/layout.service';
import { SafeUrl } from '@angular/platform-browser';
import { GettersService } from '../../services/getters.service';
import { AuthService } from '../../services/auth/auth.service';
import { Observable, Subscription, debounceTime, distinctUntilChanged, map, startWith } from 'rxjs';
import { HttpCoreApiService } from '../../services/common/http-core-api.service';
import { getDisplayName, showErrorMessage } from '../../util/raster-utils';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Menu } from '../../models/menu';
import { MenuDto } from '../../models/menu-dto';
import { ThemeService } from '../../services/theme.service';
import { RoleService } from '../../services/role.service';
import { Router } from '@angular/router';
import { FormControl } from '@angular/forms';
import { LocationService } from '../../services/location.service';
import { Device } from '../../models/device';
import { lisBaseUrl } from '../../util/constants';
import { MatMenuTrigger } from '@angular/material/menu';
import { InitService } from '../../util/init.service';
import { Config } from '../../models/config';

@Component({
  selector: 'lis-sidenav-container',
  templateUrl: './sidenav-container.component.html',
  styleUrls: ['./sidenav-container.component.scss']
})
export class SidenavContainerComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild(MatMenuTrigger) trigger!: MatMenuTrigger;

  public menuDtos: any;
  public layoutConf: any;
  public clientPhoto: SafeUrl | null = "assets/images/rasternew.svg";
  // public clientPhoto: SafeUrl | null = "/assets/images/compact_rml_logo.png";
  clientPhotoCompact!: SafeUrl | null;
  public userName = getDisplayName();
  public locationName!: String;
  public subMenuCtrl = new FormControl();
  filteredMenuDtos$!: Observable<any[]>;
  public locationDeviceList: Device[] = [];
  public deviceSelectedId: any;
  public deviceSelectedIndex: any;
  private getLocationDeviceListUrl = lisBaseUrl + 'get-deviceList';
  public appConfigUrl = lisBaseUrl + 'get-app-config';
  private subscription!: Subscription;

  constructor(private layout: LayoutService,
    private router: Router,
    private http: HttpClient,
    private gettersService: GettersService,
    private inItService: InitService,
    private authService: AuthService,
    private themeService: ThemeService,
    private roleService: RoleService,
    private coreApiService: HttpCoreApiService,
    public locationService: LocationService,
    private matSnackBar: MatSnackBar) {

  }

  ngAfterViewInit(): void {

  }


  ngOnInit() {
    this.loadMenu();
    this.layoutConf = this.layout.layoutConf;
    this.searchMenu();
    this.getCurrentLocation();
    this.getApplicationConfig();

    const config: any = this.inItService.getConfig();
  }

  /**
   * @description - Invoke resize event
   */
  @HostListener('window:resize', ['$event'])
  onResize() {
    this.isLargeDevice();
    this.isSmallDevice();
  }


  public toggleCollapse() {
    return this.layout.publishLayoutChange({
      sidebarStyle: this.layoutConf.sidebarStyle === 'compact' ? 'full' : 'compact'
    }, { transitionClass: true });
  }


  logout() {
    this.authService.logout();
    this.themeService.applyDefaultTheme();
  }


  ngOnDestroy() {
    this.locationService.clearLocationDevice();
  }

  public loadMenu() {
    this.getUserRoles(localStorage.getItem("loggedInUser"));
  }


  public getUserRoles(id: any) {
    const roleList = localStorage.getItem("state");
    this.getMenuList(roleList);
  }


  public getApplicationConfig() {
    this.coreApiService.getAll(this.appConfigUrl, (config: Config[]) => {
      localStorage.setItem('appconfig', JSON.stringify(config));
      this.loadClientName();
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    }
    )
  }

  private loadClientName() {
    const storedConfig = localStorage.getItem('appconfig');
    if (storedConfig) {
      const configArray = JSON.parse(storedConfig);
      const clientConfig = configArray.find((item: Config) => item.key === "ClientName");
      this.locationName = clientConfig ? clientConfig.value : null;
    }
  }

  /**
  * @description - Set sub menu name for selected menu object.
  * @param subMenuItem - Selected menu object.
  */
  public displaySubMenu(subMenuItem?: Menu | string): string {
    return subMenuItem && typeof subMenuItem === 'object' ? (subMenuItem.displayName ?? subMenuItem.name) : subMenuItem as string;
  }


  /**
   * @description - Method to redirect to same url.
   * @param redirectUrl
   */
  public reloadCurrentUrl(redirectUrl: string) {
    this.router.navigateByUrl('preferences/refresh', { skipLocationChange: true }).then(() => {
      this.gettersService.setObject = redirectUrl;
      this.router.navigate([redirectUrl]);
      this.subMenuCtrl.patchValue(null);
    });
  }

  public getMenuList(data: any) {
    this.roleService.setRoles(JSON.parse(data) as string[]);
    return this.getMenus(data).subscribe(
      (menuDtoList: MenuDto[]) => {
        this.menuDtos = menuDtoList;
      },
      (error) => {
        showErrorMessage(this.matSnackBar, error);
      }
    );
  }


  private getMenus(roles: string[]): Observable<MenuDto[]> {
    return this.http.get<MenuDto[]>('./assets/json/menu-dto.json').pipe(
      map((preMenuList: MenuDto[]) => {
        return this.getFilteredMenuList(preMenuList, roles);
      })
    );
  }


  private getFilteredMenuList(menuDtoList: MenuDto[], roles: string[]): MenuDto[] {
    return menuDtoList.filter(menuDto => this.filterMenu(menuDto, roles));
  }


  private filterMenu(menuDto: MenuDto, roles: string[]): boolean {
    if (this.isRolePresent(menuDto.menu.role, roles)) {
      menuDto.subMenuList = menuDto.subMenuList.filter(subMenu => this.filterSubMenu(subMenu, roles));
      return true;
    } else {
      return false;
    }
  }


  private filterSubMenu(subMenu: Menu, roles: string[]): boolean {
    return this.isRolePresent(subMenu.role, roles);
  }


  private isRolePresent(members: string | string[], roleArray: string[]): boolean {
    if (Array.isArray(members)) {
      return members.some(member => roleArray.includes(member) || member.trim() === '');
    } else {
      return roleArray.includes(members) || members.trim() === '';
    }
  }


  /**
   * @description - Icon view menu disabled larger size
   */
  isLargeDevice() {
    return window.matchMedia(`(min-width: 1441px)`).matches;
  }

  /**
   * @description - Check Screen size
   */
  isSmallDevice() {
    return window.matchMedia(`(max-width: 1279px)`).matches;
  }



  public searchMenu() {
    this.filteredMenuDtos$ = this.subMenuCtrl.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      map((searchText: string) => this.filterMenuDtos(searchText))
    );
  }


  private filterMenuDtos(searchText: string): any[] {
    if (!searchText) {
      return this.menuDtos;
    }
    const lowerCaseSearchText = searchText.toLowerCase();
    return this.menuDtos
      .map((group: any) => ({
        menu: group.menu,
        subMenuList: group.subMenuList.filter((subMenu: any) =>
          (subMenu.displayName ?? subMenu.name).toLowerCase().includes(lowerCaseSearchText)
        )
      }))
      .filter((group: any) => group.subMenuList.length > 0);
  }


  /**
 * @description - Get location device list.
 */
  public getLocationDeviceList() {

    this.locationService.locationDevice$.subscribe(deviceInfo => {
      if (!deviceInfo?.id || this.locationDeviceList.length === 0) {
        this.trigger.closeMenu();
      }
    });
    this.coreApiService.getAll(this.getLocationDeviceListUrl, (locationDeviceList: Device[]) => {
      this.locationDeviceList = locationDeviceList;
      if (this.locationDeviceList.length > 0) {
        this.getCurrentLocation();
        this.trigger.openMenu();
      }
    }, error => {
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
   * @description - Change printing device.
   */
  public selectPrintingDevice(locationDevice: Device, index: any) {
    this.locationService.setLocationDevice(locationDevice);
    const currentDevice = this.locationService.getCurrentLocationDevice();
    // this.deviceSelectedId = currentDevice ? currentDevice.id : null;
    this.deviceSelectedId = locationDevice.id;
    this.deviceSelectedIndex = index;
  }

  /**
  * @description - Get current location and find its index in the device list.
  */
  private getCurrentLocation() {
    const currentDevice = this.locationService.getCurrentLocationDevice();
    this.deviceSelectedId = currentDevice ? currentDevice.id : null;
    if (this.deviceSelectedId) {
      const deviceIndex = this.locationDeviceList.findIndex(
        (device) => device.id === this.deviceSelectedId
      );
      this.deviceSelectedIndex = deviceIndex !== -1 ? deviceIndex : 0;
    } else {
      this.deviceSelectedIndex = 0;
    }
  }



}
