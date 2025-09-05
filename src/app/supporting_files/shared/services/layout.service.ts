import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';


export interface ILayoutConf {
  navigationPos?: string;
  sidebarStyle?: string;
  dir?: string;
  layoutInTransition?: boolean;
  isMobile?: boolean;
  useBreadcrumb?: boolean;
  breadcrumb?: string;
  topbarFixed?: boolean;
}

interface ILayoutChangeOptions {
  duration?: number;
  transitionClass?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class LayoutService {
  public layoutConf: ILayoutConf | any;
  layoutConfSubject: any;
  layoutConfObservable: any;

  constructor(
    private router: Router
  ) {
    this.setAppLayout();
  }
  /**
  * @description - Settings for layout configuration
  */
  setAppLayout() {
    this.layoutConf = {
      'navigationPos': 'side',
      'sidebarStyle': 'full',
      'topbarFixed': false,
    };
    this.layoutConfSubject = new BehaviorSubject<ILayoutConf>(this.layoutConf);
    this.layoutConfObservable = this.layoutConfSubject.asObservable();
  }

  /**
   * @description - Changing layout positions
   * @param lc
   * @param opt
   */
  publishLayoutChange(lc: ILayoutConf, opt: ILayoutChangeOptions = {}) {
    const duration = opt.duration || 250;
    if (!opt.transitionClass) {
      this.layoutConf = Object.assign(this.layoutConf, lc);
      return this.layoutConfSubject.next(this.layoutConf);
    }

    this.layoutConf = Object.assign(this.layoutConf, lc, { layoutInTransition: true });
    this.layoutConfSubject.next(this.layoutConf);

    setTimeout(() => {
      this.layoutConf = Object.assign(this.layoutConf, { layoutInTransition: false });
      this.layoutConfSubject.next(this.layoutConf);
    }, duration);
  }


}

