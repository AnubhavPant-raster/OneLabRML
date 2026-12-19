/*
 * **************************************************************************
 *    CONFIDENTIAL AND PROPRIETARY
 *
 *    The source code and other information contained herein is the confidential and the exclusive property of
 *    Raster Images Pvt. Ltd. and is subject to the terms and conditions in your end user license agreement.
 *    This source code, and any other information contained herein, shall not be copied, reproduced, published,
 *    displayed or distributed, in whole or in part, in any medium, by any means, for any purpose except as
 *    expressly permitted under such license agreement.
 *
 *    Copyright Raster Images Pvt. Ltd.
 *
 *    ALL RIGHTS RESERVED
 *  **************************************************************************
 */

import { Directive, OnDestroy, OnInit } from "@angular/core";

import { Subscription, Subject } from "rxjs";
import { MatSnackBar } from "@angular/material/snack-bar";
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { DateRange } from "@angular/material/datepicker";
import { HttpCoreApiService } from "../services/common/http-core-api.service";
import { TranslateService } from "@ngx-translate/core";
import { PaginationService } from "../services/common/pagination.service";
import { Pagination } from "../models/page";
import { DateRangeFilter } from "../enums/date-range.enum";
import { HistoryFilters } from "../models/history-filters";
import { httpParamsToMap, isPresent, objectComparator } from "./raster-utils";
import dayjs from "dayjs";
import {
  desktopHisDateFormat,
  endOfLastYear,
  endOfThisMonth,
  getEndOfDay,
  getStartOfDay,
  lastMonthEndDate,
  lastMonthStartDate,
  lastNineMonth,
  lastNintyDays,
  lastOneYear,
  lastSixMonth,
  lastSixtyDays,
  lastThirtyDays,
  lastThreeMonth,
  lastWeekEndDate,
  lastWeekStartDate,
  nextMonthEndDate,
  nextMonthStartDate,
  nextSixMonthEndDate,
  nextThreeMonthEndDate,
  startOfLastYear,
  thisMonth,
  thisWeek,
  thisYear,
  today,
  yesterDay,
} from "./validators/date-validator";
import { LabDepartment } from "../models/labDepartment";
import { WardLocation } from "../models/location";
import { YearlyComparisonFilter } from "../enums/yearly-comparison-filter.enum";
import {
  ShortExpiryStock,
  StockDateRangeFilter,
} from "../enums/date-range-filter.enum";
import { Company } from "../models/company";
import { LabTest } from "../models/labTest";
import { PrintUtil } from "./print-util";
import { DomSanitizer } from "@angular/platform-browser";
import { MatDialog } from "@angular/material/dialog";
import { MatMenuTrigger } from "@angular/material/menu";
import { seven } from "./constants";

@Directive()
// eslint-disable-next-line @angular-eslint/directive-class-suffix
export class FilterUtil implements OnDestroy, OnInit {
  //For Dynamic Island param showing...
  backendParams: string = "";
  showIsland: boolean = false;
  expand: boolean = false;
  private hideTimeout: any;
  isDynamicParam = false;
  public printUtil!: PrintUtil;
  public isSetValidator = true;
  public financialYearList: string[] = [];
  public isFinancialYear = false;
  public productSearchLoading = false;
  public historyFilterFormGroup!: FormGroup;
  public historyFilters = new HistoryFilters();
  public maxToDateRange = new Date();
  public dateRangeInDays = 31; // By default 31 days for custom date range.
  public prescriptionDateRangeInDay!: number;
  public isRangeDatePicker!: boolean;
  public nextPage$ = new Subject();
  public selectCustomRangeValue!: DateRange<Date> | undefined;
  public isCustomDateRangeSelected = true;
  public dateRangeTypeEnum = DateRangeFilter;
  public customDate = false;
  public selectedCustomDate = "";
  public selectedCustomDateTypeIndex: any;
  private subscription: Subscription = new Subscription();
  public dateRangeList = Object.values(DateRangeFilter).filter(
    (dateRange) =>
      ![
        DateRangeFilter.lastWeek,
        DateRangeFilter.lastThreeMonth,
        DateRangeFilter.lastSixMonth,
        DateRangeFilter.financialYear,
        DateRangeFilter.lastNineMonth,
        DateRangeFilter.lastOneYear,
      ].includes(dateRange),
  );

  public dateRangeforChart = Object.values(DateRangeFilter).filter(
    (dateRange) =>
      ![
        DateRangeFilter.today,
        DateRangeFilter.yesterDay,
        DateRangeFilter.thisWeek,
        DateRangeFilter.lastWeek,
        DateRangeFilter.thisMonth,
        DateRangeFilter.lastMonth,
        DateRangeFilter.lastMonth,
        DateRangeFilter.lastYear,
        DateRangeFilter.financialYear,
        DateRangeFilter.thisYear,
      ].includes(dateRange),
  );

  public objectComparator = objectComparator;

  constructor(
    public formBuilder: FormBuilder,
    private snackBar: MatSnackBar,
    private coreApiService: HttpCoreApiService,
    public isMatDateRangeRequired: boolean,
    private translateService?: TranslateService,
    private paginationService?: PaginationService,
    private pagination?: Pagination,
    isPrintUtilNeded = false,
    sanitizer?: DomSanitizer,
    dialog?: MatDialog,
  ) {
    this.isMatDateRangeRequired = isMatDateRangeRequired;
    this.createFormGroup();
    if (isPrintUtilNeded) {
      this.printUtil = new PrintUtil(
        coreApiService,
        snackBar,
        sanitizer,
        translateService,
        dialog,
      );
    }
  }

  ngOnInit(): void {}

  private createFormGroup() {
    this.historyFilterFormGroup = this.formBuilder.group({
      dateRange: [null],
      searchBy: [null],
      searchValue: [null],
      billStatus: [null],
      isCancelled: [null],
      department: [null],
      financialYear: [null],
      location: [null],
      client: [null],
      test: [null],
      equipment: [null],
      matDateRange: this.formBuilder.group(
        {
          matDateFrom: [null, Validators.required],
          matDateTo: [null, Validators.required],
        },
        { validators: this.setMatDateRangeValidator() },
      ),
    });
    this.removeMatDateRangeValidators();
  }

  /**
   * @description - Set all date ranges.
   */
  public setAllDateRanges() {
    this.dateRangeList = Object.values(DateRangeFilter);
  }

  /**
   * @description - Set material date range validation.
   */
  private setMatDateRangeValidator() {
    return (formGroup: FormGroup) => {
      if (!this.isMatDateRangeRequired) {
        const matDateFromControl = formGroup.get(
          "matDateFrom",
        ) as AbstractControl;
        const matDateToControl = formGroup.get("matDateTo") as AbstractControl;
        if (matDateFromControl.value && !matDateToControl.value) {
          matDateFromControl.setErrors({ required: true });
        } else {
          matDateFromControl.setErrors(null);
        }
      }
    };
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
    }
  }

  public getHistoryFiltersParams(
    historyFilters: HistoryFilters,
    isHisDesktop = false,
    selected?: number[],
    saleCompFinYear = false,
  ): Map<string, string> {
    const mapParams = new Map<string, string>();

    if (this.matDateFrom && this.matDateFrom.value) {
      historyFilters.dateFrom = this.matDateFrom.value;
    }
    if (this.matDateTo && this.matDateTo.value) {
      historyFilters.dateTo = this.matDateTo.value;
    }

    if (isPresent(historyFilters.dateFrom)) {
      if (isHisDesktop) {
        mapParams.set(
          "fromDate",
          dayjs(historyFilters.dateFrom)
            .startOf("day")
            .format(desktopHisDateFormat),
        );
      } else {
        mapParams.set(
          "fromDate",
          getStartOfDay(dayjs(historyFilters.dateFrom).toDate()),
        );
      }
    }
    if (isPresent(historyFilters.dateTo)) {
      if (isHisDesktop) {
        mapParams.set(
          "toDate",
          dayjs(historyFilters.dateTo)
            .endOf("day")
            .format(desktopHisDateFormat),
        );
      } else {
        mapParams.set(
          "toDate",
          getEndOfDay(dayjs(historyFilters.dateTo).toDate()),
        );
      }
    }

    if (this.historyFilterFormGroup.get("equipment")?.value) {
      mapParams.set(
        "equipment",
        this.historyFilterFormGroup.get("equipment")?.value.toString(),
      );
    }

    if (this.searchValue.value && this.searchBy.value) {
      mapParams.set(this.searchBy.value, this.searchValue.value.toString());
    }
    if (this.billStatus.value) {
      mapParams.set("status", this.billStatus.value.toString());
    }
    if (this.isCancelled.value) {
      mapParams.set("billCanceled", this.isCancelled.value.toString());
    }
    if (this.departmentControl.value) {
      mapParams.set(
        "department",
        (this.departmentControl.value as LabDepartment).id.toString(),
      );
    }
    if (this.locationControl.value) {
      mapParams.set(
        "location",
        (this.locationControl.value as WardLocation).id.toString(),
      );
    }
    if (this.clientControl.value) {
      mapParams.set(
        "client",
        (this.clientControl.value as Company).id.toString(),
      );
    }
    if (this.testControl.value) {
      mapParams.set("testName", (this.testControl.value as LabTest).name);
    }

    if (this.isDynamicParam) {
      this.showDynamicParam(mapParams);
    }

    return mapParams;
  }

  public showDynamicParam(param: Map<string, string>) {
    const paramsArray = Array.from(param.keys()).map((key) => {
      let value = param.get(key);
      return `${key.toLocaleUpperCase()}: ${value}`;
    });

    this.backendParams = paramsArray.join("; ");
    this.showIsland = true;
    this.setTimeOut();
  }

  public setTimeOut() {
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
    }
    this.expand = true;
    this.hideTimeout = setTimeout(() => {
      this.expand = false;
    }, 5000); // 5 seconds
  }

  /**
   * @description - Set initial data in filters.
   * @param dateRange - Date range of initial filters.
   * @param dateFrom - From date of range
   * @param dateTo - To date of range
   */
  public setInitialDataInFilters(
    dateRange: DateRangeFilter,
    dateFrom: Date,
    dateTo: Date,
  ) {
    this.dateRange.patchValue(dateRange);
    this.historyFilters.dateRange = dateRange;
    this.setInitialDateFilters(dateFrom, dateTo);
    this.disableFromAndToDate();
  }

  public applyCustomDate(menuTrigger: MatMenuTrigger, isCancel = false) {
    if (!isCancel) {
      if (this.selectCustomRangeValue) {
        this.setDateRangeValues(
          this.selectCustomRangeValue.start!,
          this.selectCustomRangeValue.end!,
          false,
        );
        this.selectedCustomDate =
          dayjs(this.selectCustomRangeValue.start).format("DD-MM-YYYY") +
          " to " +
          dayjs(this.selectCustomRangeValue.end).format("DD-MM-YYYY");
      }
    } else {
      this.selectedCustomDate = "";
      this.selectedCustomDateTypeIndex = "";
      this.customDate = false;
      this.maxToDateRange = new Date();
      this.isCustomDateRangeSelected = true;
      this.selectCustomRangeValue = new DateRange<Date>(null, null);
    }
    menuTrigger.closeMenu();
  }

  /**
   * @description - Construct map params for filters.
   * @returns - Map params.
   */
  public constructMapParamsForFilters(): Map<string, string> {
    if (this.pagination) {
      return this.paginationService
        ? httpParamsToMap(
            this.paginationService.getParams(
              this.pagination,
              this.getHistoryFiltersParams(this.historyFilters),
            ),
          )
        : this.getHistoryFiltersParams(this.historyFilters);
    } else {
      return new Map(); // Return an empty Map
    }
  }

  /**
   * @description - Enable / Disable material date range / from / to date.
   */
  private disableFromAndToDate() {
    if (this.dateRange.value === DateRangeFilter.custom) {
      this.matDateRange.enable();
    } else {
      this.matDateRange.disable();
    }
  }

  /**
   * @description - Remove material date range controls.
   */
  private removeMatDateRangeControl() {
    this.matDateRange.removeControl("matDateFrom");
    this.matDateRange.removeControl("matDateTo");
  }

  /**
   * @description - Add/Remove financial year validators.
   */
  public addOrRemoveFinancialYearValidators() {
    if (this.dateRange.value === DateRangeFilter.financialYear) {
      this.financialYear.addValidators(Validators.required);
    } else {
      this.financialYear.removeValidators(Validators.required);
    }
    this.financialYear.updateValueAndValidity();
  }

  /**
   * @description - Set date range values.
   * @param fromDate - From date.
   * @param toDate - To date.
   * @param isFromDateAlone - Is from date alone.
   * @param dateRange - Date range.
   */
  public setDateRangeValues(
    fromDate: Date,
    toDate: Date,
    isFromDateAlone: boolean,
    dateRange?: DateRangeFilter,
  ) {
    if (isFromDateAlone) {
      this.fromDate.patchValue(fromDate);
      this.fromDate.disable();
      return;
    }
    if (dateRange) {
      this.dateRange.patchValue(dateRange);
    }
    this.historyFilters.dateFrom = fromDate;
    this.historyFilters.dateTo = toDate;
    this.historyFilters.selectedDateRange = [fromDate, toDate];
    this.setMatDateRangeValues();
    this.disableFromAndToDate();
  }

  /**
   * @description - Called while changing date range.
   * @param dateRange - To get value of Date Range.
   * @param isFromDateAlone - Is from date alone need to set.
   * @param isShortExpiryStock - Is short expiry stock.
   */
  public onChangeOfRangeOption(
    dateRange: string,
    isFromDateAlone = false,
    isShortExpiryStock = false,
  ) {
    if (dateRange === DateRangeFilter.financialYear.toString()) {
      if (!isFromDateAlone) {
        this.removeMatDateRangeControl();
      } else {
        this.fromDate.patchValue(null);
      }
      this.historyFilters.dateRange = DateRangeFilter.financialYear;
      this.isFinancialYear = true;
      this.historyFilters.selectedDateRange = null;
      this.addOrRemoveFinancialYearValidators();
    } else {
      this.addMatDateRangeControl();
    }
    if (dateRange === DateRangeFilter.today.toString()) {
      this.historyFilters.dateRange = DateRangeFilter.today;
      this.setDateRangeValues(today(), today(), isFromDateAlone);
    } else if (dateRange === DateRangeFilter.yesterDay.toString()) {
      this.historyFilters.dateRange = DateRangeFilter.yesterDay;
      this.setDateRangeValues(yesterDay(), yesterDay(), isFromDateAlone);
    } else if (dateRange === DateRangeFilter.thisWeek.toString()) {
      this.historyFilters.dateRange = DateRangeFilter.thisWeek;
      this.setDateRangeValues(thisWeek(), today(), isFromDateAlone);
    } else if (dateRange === DateRangeFilter.thisMonth.toString()) {
      this.historyFilters.dateRange = DateRangeFilter.thisMonth;
      this.setDateRangeValues(
        thisMonth(),
        isShortExpiryStock ? endOfThisMonth() : today(),
        isFromDateAlone,
      );
    } else if (dateRange === ShortExpiryStock.nextMonth.toString()) {
      this.setDateRangeValues(
        nextMonthStartDate(),
        nextMonthEndDate(),
        isFromDateAlone,
      );
    } else if (dateRange === StockDateRangeFilter.thirtyDays.toString()) {
      this.setDateRangeValues(lastThirtyDays(), today(), isFromDateAlone);
    } else if (dateRange === StockDateRangeFilter.sixtyDays.toString()) {
      this.setDateRangeValues(lastSixtyDays(), today(), isFromDateAlone);
    } else if (dateRange === StockDateRangeFilter.nintyDays.toString()) {
      this.setDateRangeValues(lastNintyDays(), today(), isFromDateAlone);
    } else if (dateRange === StockDateRangeFilter.threeMonth.toString()) {
      this.setDateRangeValues(lastThreeMonth(), today(), isFromDateAlone);
    } else if (dateRange === StockDateRangeFilter.sixMonth.toString()) {
      this.setDateRangeValues(lastSixMonth(), today(), isFromDateAlone);
    } else if (dateRange === DateRangeFilter.lastMonth.toString()) {
      this.historyFilters.dateRange = DateRangeFilter.lastMonth;
      this.setDateRangeValues(
        lastMonthStartDate(),
        lastMonthEndDate(),
        isFromDateAlone,
      );
    } else if (dateRange === DateRangeFilter.lastThreeMonth.toString()) {
      this.historyFilters.dateRange = DateRangeFilter.lastThreeMonth;
      this.setDateRangeValues(lastThreeMonth(), today(), isFromDateAlone);
    } else if (dateRange === ShortExpiryStock.nextThreeMonth.toString()) {
      this.setDateRangeValues(
        nextMonthStartDate(),
        nextThreeMonthEndDate(),
        isFromDateAlone,
      );
    } else if (dateRange === ShortExpiryStock.nextSixMonth.toString()) {
      this.setDateRangeValues(
        nextMonthStartDate(),
        nextSixMonthEndDate(),
        isFromDateAlone,
      );
    } else if (dateRange === DateRangeFilter.lastSixMonth.toString()) {
      this.historyFilters.dateRange = DateRangeFilter.lastSixMonth;
      this.setDateRangeValues(lastSixMonth(), today(), isFromDateAlone);
    } else if (dateRange === DateRangeFilter.lastNineMonth.toString()) {
      this.historyFilters.dateRange = DateRangeFilter.lastNineMonth;
      this.setDateRangeValues(lastNineMonth(), today(), isFromDateAlone);
    } else if (dateRange === DateRangeFilter.thisYear.toString()) {
      this.historyFilters.dateRange = DateRangeFilter.thisYear;
      this.setDateRangeValues(thisYear(), today(), isFromDateAlone);
    } else if (dateRange === DateRangeFilter.lastYear.toString()) {
      this.historyFilters.dateRange = DateRangeFilter.lastYear;
      this.setDateRangeValues(
        startOfLastYear(),
        endOfLastYear(),
        isFromDateAlone,
      );
    } else if (dateRange === DateRangeFilter.lastOneYear.toString()) {
      this.historyFilters.dateRange = DateRangeFilter.lastOneYear;
      this.setDateRangeValues(lastOneYear(), today(), isFromDateAlone);
    } else if (dateRange === DateRangeFilter.custom.toString()) {
      this.historyFilters.dateRange = DateRangeFilter.custom;
      if (isFromDateAlone) {
        this.fromDate.patchValue(null);
        this.fromDate.enable();
        return;
      }
      this.historyFilters.dateFrom = null;
      this.historyFilters.dateTo = null;
      this.financialYear.patchValue(null);
      this.historyFilters.selectedDateRange = null;
      this.clearMatDateRangeValues();
      this.isFinancialYear = false;
      this.matDateRange.enable();
      this.addOrRemoveFinancialYearValidators();
    } else if (dateRange === DateRangeFilter.lastWeek.toString()) {
      this.historyFilters.dateRange = DateRangeFilter.lastWeek;
      this.setDateRangeValues(
        lastWeekStartDate(),
        lastWeekEndDate(),
        isFromDateAlone,
      );
    } else if (dateRange.toUpperCase() === YearlyComparisonFilter.year) {
      this.isFinancialYear = false;
    }
  }

  /**
   * @description - Clear material date range values.
   */
  private clearMatDateRangeValues() {
    this.matDateRange.setValue({
      matDateFrom: null,
      matDateTo: null,
    });
  }

  /**
   * @description - Set initial data in filters.
   * @param dateFrom - From date of range
   * @param dateTo - To date of range
   */
  public setInitialDateFilters(dateFrom: Date, dateTo: Date) {
    this.historyFilters.dateFrom = dateFrom;
    this.historyFilters.dateTo = dateTo;
    this.historyFilters.selectedDateRange = [dateFrom, dateTo];
    this.addMatDateRangeControl();
    this.setMatDateRangeValues();
  }

  /**
   * @description - Select Custom Date Range.
   * @param selectedMomentDate - Menu Event.
   * @param isDateRangeInWeek - boolean value of week variable.
   */
  public selectCustomDateRange(
    selectedMomentDate: any,
    isDateRangeInWeek = false,
  ) {
    if (
      !this.selectCustomRangeValue?.start ||
      this.selectCustomRangeValue?.end
    ) {
      if (isDateRangeInWeek) {
        this.maxToDateRange = dayjs(selectedMomentDate.toDate())
          .startOf("day")
          .add(seven - 1, "day")
          .toDate();
      }
      this.selectCustomRangeValue = new DateRange<Date>(
        selectedMomentDate,
        null,
      );
    } else {
      const startDate = this.selectCustomRangeValue.start;
      const endDate = selectedMomentDate;
      if (endDate < startDate) {
        this.selectCustomRangeValue = new DateRange<Date>(endDate, null);
        this.maxToDateRange = dayjs(selectedMomentDate.toDate())
          .startOf("day")
          .add(seven - 1, "day")
          .toDate();
      } else {
        this.selectCustomRangeValue = new DateRange<Date>(startDate, endDate);
      }
    }
    if (this.maxToDateRange > new Date()) {
      this.maxToDateRange = new Date();
    }
    if (this.selectCustomRangeValue.start && this.selectCustomRangeValue.end) {
      this.isCustomDateRangeSelected = false;
    } else {
      this.isCustomDateRangeSelected = true;
    }
  }

  /**
   * @description - Set date range list.
   */
  public setDateRangeList() {
    this.dateRangeList = this.dateRangeList.filter(
      (dateRange) =>
        ![
          this.dateRangeTypeEnum.lastThreeMonth,
          this.dateRangeTypeEnum.lastSixMonth,
          this.dateRangeTypeEnum.thisYear,
          this.dateRangeTypeEnum.financialYear,
        ].includes(dateRange),
    );
  }

  /**
   * @description - Set date range list.
   */
  public setDateRangeForDashboardList() {
    this.dateRangeList = this.dateRangeList.filter(
      (dateRange) =>
        ![
          this.dateRangeTypeEnum.lastThreeMonth,
          this.dateRangeTypeEnum.lastSixMonth,
          this.dateRangeTypeEnum.financialYear,
        ].includes(dateRange),
    );
  }

  /**
   * @description - Set material date range values.
   */
  public setMatDateRangeValues() {
    this.isFinancialYear = false;
    this.matDateRange.setValue({
      matDateFrom: this.historyFilters.dateFrom,
      matDateTo: this.historyFilters.dateTo,
    });
  }

  /**
   * @description - Select Custom Date Range Type.
   * @param dateRange - selected date range value
   * @param menuTrigger - Menu Event.
   * @param id - selected index value.
   */
  public selectCustomDateRangeType(
    dateRange: string,
    menuTrigger: MatMenuTrigger,
    id: number,
  ) {
    if (dateRange === this.dateRangeTypeEnum.custom) {
      this.customDate = true;
    } else {
      this.selectCustomRangeValue = new DateRange<Date>(null, null);
      this.onChangeOfRangeOption(dateRange);
      this.customDate = false;
      menuTrigger.closeMenu();
    }
    this.selectedCustomDate = dateRange;
    this.selectedCustomDateTypeIndex = id;
  }

  /**
   * @description - Clear material date range validators based on condition.
   */
  public removeMatDateRangeValidators() {
    if (!this.isMatDateRangeRequired) {
      this.matDateFrom.removeValidators([Validators.required]);
      this.matDateTo.removeValidators([Validators.required]);
      this.matDateFrom.updateValueAndValidity();
      this.matDateTo.updateValueAndValidity();
    }
  }

  /**
   * @description - Add material date range controls.
   */
  private addMatDateRangeControl() {
    this.matDateRange.addControl(
      "matDateFrom",
      new FormControl("", [Validators.required]),
    );
    this.matDateRange.addControl(
      "matDateTo",
      new FormControl("", [Validators.required]),
    );
    this.removeMatDateRangeValidators(); // Based on condition clear date range validators.
  }

  /**
   * @description - Set initial date.
   */
  public setInitialDate() {
    this.setInitialDataInFilters(
      DateRangeFilter.thisMonth,
      thisMonth(),
      today(),
    );
  }

  /**
   * @description - To set today date as initial date.
   */
  public setTodayDateAsInitialDate() {
    this.maxToDateRange = new Date(today());
    this.setInitialDataInFilters(DateRangeFilter.today, today(), today());
  }

  public setlastThreeMonthAsInitialDate() {
    this.maxToDateRange = new Date(lastThreeMonth());
    this.setInitialDataInFilters(
      DateRangeFilter.lastThreeMonth,
      lastThreeMonth(),
      today(),
    );
  }

  public get dateRange(): AbstractControl {
    return this.historyFilterFormGroup.get("dateRange") as AbstractControl;
  }

  public get matDateRange(): FormGroup {
    return this.historyFilterFormGroup.get("matDateRange") as FormGroup;
  }

  public get matDateFrom(): AbstractControl {
    return this.matDateRange.get("matDateFrom") as AbstractControl;
  }

  public get matDateTo(): AbstractControl {
    return this.matDateRange.get("matDateTo") as AbstractControl;
  }

  public get searchBy(): FormGroup {
    return this.historyFilterFormGroup.get("searchBy") as FormGroup;
  }

  public get searchValue(): FormGroup {
    return this.historyFilterFormGroup.get("searchValue") as FormGroup;
  }

  public get billStatus(): FormGroup {
    return this.historyFilterFormGroup.get("billStatus") as FormGroup;
  }

  public get isCancelled(): FormGroup {
    return this.historyFilterFormGroup.get("isCancelled") as FormGroup;
  }

  public get departmentControl(): AbstractControl {
    return this.historyFilterFormGroup.get("department") as AbstractControl;
  }

  public get testControl(): AbstractControl {
    return this.historyFilterFormGroup.get("test") as AbstractControl;
  }

  public get locationControl(): AbstractControl {
    return this.historyFilterFormGroup.get("location") as AbstractControl;
  }

  public get clientControl(): AbstractControl {
    return this.historyFilterFormGroup.get("client") as AbstractControl;
  }

  public get fromDate(): AbstractControl {
    return this.historyFilterFormGroup.get("fromDate") as AbstractControl;
  }

  public get financialYear(): AbstractControl {
    return this.historyFilterFormGroup.get("financialYear") as AbstractControl;
  }
}
