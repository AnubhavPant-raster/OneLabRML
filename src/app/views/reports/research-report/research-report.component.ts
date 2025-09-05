import { AfterViewInit, Component, HostBinding, OnDestroy, OnInit } from '@angular/core';
import { AbstractMastersDirective } from '../../masters/base/abstract-masters.directive';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../../masters/base/raster-init';
import { MyErrorStateMatcher } from '../../masters/base/error-state-matcher';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { FormBuilder } from '@angular/forms';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { TranslateService } from '@ngx-translate/core';
import { FilterDataService } from 'src/app/supporting_files/shared/services/filter-data-share.service';
import { LabTest } from 'src/app/supporting_files/shared/models/labTest';
import { Observable, Subject } from 'rxjs';
import { DomSanitizer } from '@angular/platform-browser';
import { PrintTemplateEnum } from 'src/app/supporting_files/shared/enums/print-template-enum.enum';

@Component({
  selector: 'app-research-report',
  templateUrl: './research-report.component.html',
  styleUrls: ['./research-report.component.scss']
})
export class ResearchReportComponent extends AbstractMastersDirective implements AfterViewInit, OnInit, OnDestroy {

  @HostBinding('class.full-height') fullHeight = true;
  public rasterInit!: RasterInit;
  public matcher = new MyErrorStateMatcher();
  public onChangeFilterApply = true;
  public displayedColumns: string[] = ['id', 'patientId', 'billNumber', 'visitDate', 'patientName', 'details', 'center', 'testResults', 'opd', 'totalBill'];
  private worksheetReportUrl = lisBaseUrl + '';
  public testUrl = lisBaseUrl + 'get-tests';
  public exportTemplateEnum = PrintTemplateEnum.researchReport;
  filteredTestList!: Observable<LabTest[]>;
  public nextPageTest$ = new Subject<void>();


  constructor(private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    public dialog: MatDialog,
    public formBuilder: FormBuilder,
    private paginationService: PaginationService,
    public sanitizer: DomSanitizer,
    private translateService: TranslateService) {
    super(coreApiService, paginationService, matSnackBar, dialog, formBuilder, translateService, sanitizer, true);

  }

  ngOnInit(): void {
    this.filterUtil.setTodayDateAsInitialDate();
    [this.filterUtil.testControl].forEach(controlName => {
      this.setValidation(controlName);
    });
    this.filteredTestList = this.loadEntities(this.filterUtil.testControl, this.nextPageTest$, this.testUrl);
  }


  ngAfterViewInit() {
    super.ngAfterViewInit();
    // this.initPaginator();
  }


  /**
   * @description - Reset to default filters.
   */
  public resetToDefaultFilters() {
    this.filterUtil.historyFilterFormGroup.reset();
    this.filterUtil.setTodayDateAsInitialDate();
  }

  private initPaginator() {
    this.constructPaginationUrl(this.worksheetReportUrl, this.onChangeFilterApply);
    this.getPageableContent();
  }

  onScroll(controlName: string) {
    if (controlName == 'test') {
      this.nextPageTest$.next();
    } else if (controlName == 'location') {
    }
  }

  public displayTestFn(test: LabTest): string {
    return test ? test.name : '';
  }

}
