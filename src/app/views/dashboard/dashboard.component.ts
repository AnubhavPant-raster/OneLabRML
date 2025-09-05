import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, HostBinding, OnInit, ViewChild } from '@angular/core';
import { NgScrollbar } from 'ngx-scrollbar';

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

  constructor(private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.initialChartSetUp();
    this.refreshedTime = new Date();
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

