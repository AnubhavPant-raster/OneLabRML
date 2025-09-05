import { AfterViewInit, ChangeDetectorRef, Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { LayoutService } from '../../../services/layout.service';
import { Subscription, of } from 'rxjs';
import { Event, NavigationEnd, Router } from '@angular/router';
import { isPresent } from 'src/app/app.component';
import { GettersService } from '../../../services/getters.service';
import { animate, style, transition, trigger } from '@angular/animations';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss'],
  animations: [
    trigger('routeAnimation', [
      transition('* <=> *', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('100ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
  ],
})
export class MainLayoutComponent implements OnInit, AfterViewInit, OnDestroy {
  public layoutConf: any = {};
  private isMobile!: boolean;
  private layoutConfSub!: Subscription;
  private moduleNameEnum: any[] = ['preferences', 'worklist', 'billing', 'dashboard', 'reports', 'sampling'];
  public moduleName!: string;
  private currentUrl!: string;
  private componentName!: string;
  private nestedComponentName!: string;
  private subscription: Subscription = new Subscription();
  public showLoader = of(false);

  constructor(private layout: LayoutService, private router: Router, private getterSetterService: GettersService, private cdr: ChangeDetectorRef) {

    this.isUrlCheck();
    // this.subscription.add(commandService.commands.subscribe(command => this.handleCommand(command)));
  }
  ngOnInit() {
    this.layoutConf = this.layout.layoutConf;
    this.isMobile = this.isSmallDevice();
    this.layout.publishLayoutChange({
      isMobile: this.isMobile,
      sidebarStyle: this.isMobile ? 'closed' : 'full'
    });
  }

  ngAfterViewInit(): void {
    this.subscription.add(this.layout.layoutConfObservable.subscribe((change: any) => {
    }));
    this.cdr.detectChanges();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    this.showLoader = of(false);
  }


  isSmallDevice() {
    return window.matchMedia(`(max-width: 1279px)`).matches;
  }

  isLargeDevice() {
    return window.matchMedia(`(min-width: 1441px)`).matches;
  }


  /**
   * @description - Invoke resize event
   * @param event
   */
  @HostListener('window:resize', ['$event'])
  onResize() {
    this.isMobile = this.isSmallDevice();
    if (this.layout.layoutConf.sidebarStyle === 'full' || this.layout.layoutConf.sidebarStyle === 'closed') {
      this.layout.publishLayoutChange({
        isMobile: this.isMobile,
        sidebarStyle: this.isMobile ? 'closed' : 'full'
      });
    }
    if (this.layout.layoutConf.sidebarStyle === 'compact') {
      this.layout.publishLayoutChange({
        isMobile: this.isMobile,
        sidebarStyle: this.isMobile ? 'closed' : 'compact'
      });
      if (this.isLargeDevice()) {
        this.layout.publishLayoutChange({
          isMobile: this.isMobile,
          sidebarStyle: this.isMobile ? 'closed' : 'full'
        });
      }
    }
  }


  /**
   * @description - Close sidebar on click
   */
  closeSidebar() {
    this.layout.publishLayoutChange({
      sidebarStyle: 'closed'
    });
  }

  private isUrlCheck() {
    this.router.events.subscribe((event: Event) => {
      if (event instanceof NavigationEnd) {
        this.currentUrl = event.url;
        const splitted = this.currentUrl.split('/');
        this.moduleName = splitted[1];
        this.componentName = splitted[2];
        this.nestedComponentName = splitted[3];
        if (splitted[2] !== 'refresh') {
          setTimeout(() => {
            this.showLoader = of(false);
          }, 200);
        }
      }
    });
  }

  public isRouteChangeValue(): boolean | any {
    switch (this.moduleName) {
      case this.moduleNameEnum[0]:
        if (this.moduleName === this.moduleNameEnum[0]) {
          if (this.nestedComponentName === 'add-testt') {
            return false;
          } else if (this.nestedComponentName === 'create-material') {
            return false;
          }
          else {
            return true;
          }
        }
        break;

      case this.moduleNameEnum[1]:
        if (this.moduleName === this.moduleNameEnum[1]) {
          if (this.nestedComponentName === 'result-entryy') {
            return false;
          } else {
            return true;
          }
        }
        break;

      case this.moduleNameEnum[2]:
        return true;
        break;

      case this.moduleNameEnum[3]:
        return true;
        break;

      case this.moduleNameEnum[4]:
        return true;
        break;

      case this.moduleNameEnum[5]:
        return true;
        break;

      default:
        return true;
    }
    return false;
  }


  /**
  * @description - Method to reload component.
  */
  public reloadComponent() {
    if (isPresent(this.getterSetterService.getObject)) {
      this.showLoader = of(true);
      // showMessage(this.snackBar , 'Loading ...');
    }
  }




}
