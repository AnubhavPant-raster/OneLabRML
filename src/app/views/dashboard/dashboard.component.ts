import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, HostBinding, OnInit, ViewChild } from '@angular/core';
import { NgScrollbar } from 'ngx-scrollbar';
import { MatDialog } from '@angular/material/dialog';
import { LicenseStatusComponent } from '../signin/license-status/license-status.component';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, AfterViewInit {
  @ViewChild(NgScrollbar) scrollbarRef!: NgScrollbar;
  @ViewChild('collectionTemplate') collectionTemplate!: ElementRef<any>;
  @ViewChild('departmentCountTemplate') departmentCountTemplate!: ElementRef<any>;
  @HostBinding('class.full-height') fullHeight = true;
  @HostBinding('class.dashboard-container') dashboardContainer = true;

  public refreshedTime: any;
  public dashboardRefresh = false;
  public interval: any;

  public collections = false;
  public departmentCount = false;

  constructor(
    private cdr: ChangeDetectorRef,
    private dialog: MatDialog,
    private http: HttpClient
  ) {
    console.log('dashboard constructor');
  }

  ngOnInit(): void {
    console.log('>>> DASHBOARD COMPONENT LOADED <<<');

    this.initialChartSetUp();
    this.refreshedTime = new Date();

    const shouldShow = localStorage.getItem('licensePopupShouldShow') === 'true';
    const acknowledged = localStorage.getItem('licensePopupAcknowledged') === 'true';
    const daysStr = localStorage.getItem('licenseDays');
    const days = daysStr !== null ? Number(daysStr) : null;

    if (shouldShow && !acknowledged && days === 0) {
      this.dialog.open(LicenseStatusComponent, {
        width: '400px',
        disableClose: true,
        data: { days }
      });
    }
  }

  ngAfterViewInit(): void {
    this.observeElements();
  }

  public initialChartSetUp() {
    this.collections = true;
    this.departmentCount = true;
  }

  public observeElements() {
    const threshold = [1];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.checkForNextChart(observer);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    if (this.collectionTemplate?.nativeElement) {
      observer.observe(this.collectionTemplate.nativeElement);
    }
    if (this.departmentCountTemplate?.nativeElement) {
      observer.observe(this.departmentCountTemplate.nativeElement);
    }
  }

  public checkForNextChart(observer: IntersectionObserver) {
    if (!this.collections) {
      this.collections = true;
      setTimeout(() => {
        observer.observe(this.collectionTemplate.nativeElement);
      }, 500);
    }
    if (!this.departmentCount) {
      this.departmentCount = true;
      setTimeout(() => {
        observer.observe(this.departmentCountTemplate.nativeElement);
      }, 500);
    }
    this.cdr.detectChanges();
  }

  public onDashboardRefreshCheckboxChange() {
    if (this.dashboardRefresh) {
      this.interval = setInterval(() => {
        this.observeElements();
        this.refreshedTime = new Date();
        this.cdr.detectChanges();
      }, 3000);
    } else {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
}
