import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { MenuDto } from '../../models/menu-dto';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { GettersService } from '../../services/getters.service';
import { PaginationService } from '../../services/common/pagination.service';
import { Menu } from '../../models/menu';
import { isPresent } from '../../util/raster-utils';
import { AuthService } from '../../services/auth/auth.service';
import { LayoutService } from '../../services/layout.service';
import { refreshUrl } from '../../util/constants';
import { Observable } from 'rxjs';
import { ThemeService } from '../../services/theme.service';
import { RoleService } from '../../services/role.service';



@Component({
  selector: 'lis-sidenav',
  templateUrl: './sidenav.component.html',
  styleUrls: ['./sidenav.component.scss']
})



export class SidenavComponent implements OnInit, OnChanges {

  @Input() menuDtos!: MenuDto[];

  public menuDtoList: MenuDto[] | any = [];
  public clickedParentMenuIndex!: any;
  public clickedSubMenuIndex!: any;
  public layoutConf: any;

  private MENU_COMPONENT_NAME = 'Inbox';
  public showBatch = (menuName: string) => menuName.includes(this.MENU_COMPONENT_NAME) ? true : false;


  constructor(private http: HttpClient,
    private router: Router,
    private gettersService: GettersService,
    private layout: LayoutService,
    private authService: AuthService,
    private paginationService: PaginationService,
    public roleService:RoleService) {
    // this.http.get('./assets/json/menu-dto.json').subscribe((data: any) => {
    //   this.menuDtoList = data;
    //   console.log(data);
    // })
    this.layoutConf = this.layout.layoutConf;
  }
  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges) {
    // if (isPresent(changes['menuDtos']?.currentValue) && isPresent(changes['menuDtos']?.currentValue.menuDtoList)) {
    //   this.menuDtoList = changes['menuDtos'].currentValue.menuDtoList;
    //   console.log(this.menuDtoList);
    // } else {
    //   this.menuDtoList = [];
    // }
    if (isPresent(this.menuDtos)) {
      this.menuDtoList = this.menuDtos;
    }

  }

  getComponentAndModuleName() {
    const componentURl = this.router.routerState.snapshot.url;
    this.gettersService.setObject = componentURl;
    localStorage.setItem('COMPNAME', componentURl);
  }

  /**
  * @description - Method to reload page.
  * @param url - Selected url to reload.
  */
  public reloadPage(url: string, parentMenuIndex?: number | any, subManuIndex?: number | any, subMenu?: Menu) {
    this.clickedParentMenuIndex = isPresent(parentMenuIndex) ? parentMenuIndex : null;
    this.clickedSubMenuIndex = isPresent(subManuIndex) ? subManuIndex : null;
    if (url) {
      this.reloadCurrentUrl(url);
      this.authService.setBreadCrumbTitle = '';

    } else {
      this.gettersService.setObject = null;
      this.authService.setBreadCrumbTitle = '';
    }
    if (this.isSmallDevice()) {
      this.layout.publishLayoutChange({
        sidebarStyle: 'closed'
      }, { transitionClass: true });
    }
  }


  /**
 * @description - Check Screen size
 */
  public isSmallDevice() {
    return window.matchMedia(`(max-width: 1279px)`).matches;
  }

  public toggleCollapse() {
    if (this.layoutConf.sidebarStyle === 'full') {
      return false;
    }
    // * --> compact
    this.layout.publishLayoutChange({
      sidebarStyle: 'full'
    }, { transitionClass: true });
    return true;
  }

  /**
 * @description - Method to redirect to patient explorer.
 * @param { string } redirectUrl
 */
  private reloadCurrentUrl(redirectUrl: string) {
    this.router.navigateByUrl(refreshUrl, { skipLocationChange: true }).then(() => {
      this.gettersService.setObject = redirectUrl;
      this.router.navigate([redirectUrl]);
    });
  }




}

