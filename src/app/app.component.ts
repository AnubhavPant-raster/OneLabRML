import { Component, Renderer2 } from '@angular/core';
import { ThemeService } from './supporting_files/shared/services/theme.service';
import { GettersService } from './supporting_files/shared/services/getters.service';
import { ActivatedRoute, ActivationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import { IdleTimeoutService } from './supporting_files/shared/services/idle-timeout.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],

})
export class AppComponent {
  title = 'web_lis';
  constructor(private themeService: ThemeService,
    private renderer: Renderer2,
    private gettersService: GettersService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private idleTimeoutService: IdleTimeoutService,
    private translate: TranslateService) {
    this.translate.setDefaultLang('en');
    this.translate.use('en');
  }
  ngAfterViewInit() {

  }

  ngOnInit() {
    this.loadComponentAndModuleName();
    this.idleTimeoutService.startWatching();
  }

  private loadComponentAndModuleName() {
    this.router.events.pipe(filter(event => event instanceof ActivationEnd), map(() => {
      let child = this.activatedRoute.firstChild;
      while (child) {
        if (child.firstChild) {
          child = child.firstChild;
        } else if (child.firstChild) {
          child = child.firstChild;
        } else if (child.snapshot.data && child.snapshot.data['componentName'] && child.snapshot.data['moduleName']) {
          return child.snapshot.data;
        } else {
          return null;
        }
      }
      return null;
    })).subscribe((customData: any) => {
      if (isPresent(customData)) {
        this.gettersService.componentName = customData['componentName'];
        this.gettersService.moduleName = customData['moduleName'];
      }
    });
  }
}

export function isPresent(obj: any): boolean {
  return obj !== undefined && obj !== null && obj !== '';
}