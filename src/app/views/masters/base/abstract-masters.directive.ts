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

import { FocusKeyManager } from "@angular/cdk/a11y";
import {
  AfterViewInit,
  Directive,
  HostBinding,
  OnDestroy,
  QueryList,
  ViewChild,
  ViewChildren,
} from "@angular/core";
import { AbstractControl, FormBuilder, FormControl } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { MatPaginator, PageEvent } from "@angular/material/paginator";
import { MatSnackBar } from "@angular/material/snack-bar";
import { MatSort } from "@angular/material/sort";
import { TranslateService } from "@ngx-translate/core";
import { NgScrollbar } from "ngx-scrollbar";
import {
  BehaviorSubject,
  Observable,
  Subscription,
  catchError,
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  exhaustMap,
  filter,
  map,
  of,
  pairwise,
  scan,
  share,
  startWith,
  switchMap,
  takeWhile,
  tap,
  timer,
} from "rxjs";
import { isPresentAndHasValue } from "src/app/supporting_files/shared/components/breadcrumb/breadcrumb.component";
import { FocusDirective } from "src/app/supporting_files/shared/directives/focus-directive.directive";
import { Page, Pagination } from "src/app/supporting_files/shared/models/page";
import { HttpCoreApiService } from "src/app/supporting_files/shared/services/common/http-core-api.service";
import { PaginationService } from "src/app/supporting_files/shared/services/common/pagination.service";
import {
  defaultPageSize,
  minimumOneCharSearch,
  ten,
} from "src/app/supporting_files/shared/util/constants";
import { RasterInit } from "./raster-init";
import {
  isPresentString,
  isPresentStringType,
  setDialogConfig,
  showErrorMessage,
} from "src/app/supporting_files/shared/util/raster-utils";
import { isPresent } from "src/app/app.component";
import { HttpErrorResponse } from "@angular/common/http";
import { HisUrlType } from "src/app/supporting_files/shared/enums/his-url-type.enum";
import { CombineFilterData } from "src/app/supporting_files/shared/models/combine-filter-data";
import { DeletePopupComponent } from "src/app/supporting_files/shared/components/delete-popup/delete-popup.component";
import { FilterUtil } from "src/app/supporting_files/shared/util/filter-util";
import { ConfirmationDialogComponent } from "src/app/supporting_files/shared/components/confirmation-dialog/confirmation-dialog.component";
import { DomSanitizer } from "@angular/platform-browser";
import { LocationService } from "src/app/supporting_files/shared/services/location.service";

@Directive()
export abstract class AbstractMastersDirective
  implements AfterViewInit, OnDestroy
{
  // Binding class.full-height to the html component.
  @HostBinding("class.full-height") fullHeight = true;

  // Focus Directive.
  @ViewChildren(FocusDirective)
  public focusValidators!: QueryList<FocusDirective>;

  @ViewChild("scrollRef") scrollRef!: NgScrollbar;

  // Material data table reference.
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  public changeFilterApply = true;
  public sortedDirection = "";

  public filterUtil!: FilterUtil;
  public keyManager!: FocusKeyManager<FocusDirective>;
  public searchTextControl = new FormControl();

  // Data Table member variables.
  public pageable = new Page();
  public pagination = new Pagination();
  public defaultPage: PageEvent;
  public matSnackBar: MatSnackBar;
  public searchInDataTable = new BehaviorSubject<string>("");
  public isPresentAndHasValue = isPresentAndHasValue;
  private isRetainInSamePage = true;
  private coreApiServiceAbsMasters: HttpCoreApiService;
  private paginationServiceAbsMasters: PaginationService;
  private deleteDialog!: MatDialog;
  private subscriptionPage = new Subscription();
  public loading = of(false);
  // private pageRetained: PageEvent;

  constructor(
    coreApiServiceAbsMasters: HttpCoreApiService,
    paginationServiceAbsMasters: PaginationService,
    errorSnackBar: MatSnackBar,
    dialog?: MatDialog,
    formBuilder?: FormBuilder,
    translateService?: TranslateService,
    sanitizer?: DomSanitizer,
    // stockLocationService?: LocationService,
    isPrintUtilNeeded = false,
  ) {
    this.defaultPage = {
      length: 0,
      pageIndex: 0,
      pageSize: defaultPageSize,
      previousPageIndex: -1,
    };
    this.defaultPage = {
      length: 0,
      pageIndex: 0,
      pageSize: defaultPageSize,
      previousPageIndex: -1,
    };
    if (dialog) {
      this.deleteDialog = dialog;
    }
    if (formBuilder && !isPrintUtilNeeded) {
      this.filterUtil = new FilterUtil(
        formBuilder,
        errorSnackBar,
        coreApiServiceAbsMasters,
        true,
        translateService,
        paginationServiceAbsMasters,
        this.pagination,
      );
    }
    if (formBuilder && isPrintUtilNeeded) {
      this.filterUtil = new FilterUtil(
        formBuilder,
        errorSnackBar,
        coreApiServiceAbsMasters,
        true,
        translateService,
        paginationServiceAbsMasters,
        this.pagination,
        isPrintUtilNeeded,
        sanitizer,
        dialog,
      );
    }

    this.coreApiServiceAbsMasters = coreApiServiceAbsMasters;
    this.paginationServiceAbsMasters = paginationServiceAbsMasters;
    this.matSnackBar = errorSnackBar;
  }

  ngAfterViewInit(): void {
    this.keyManager = new FocusKeyManager(this.focusValidators).withWrap();
    // Retain in same page config settings.
  }

  ngOnDestroy(): void {
    this.subscriptionPage.unsubscribe();
  }

  /**
   * @description - Get pageable contents.
   * @param customDtoAsPageable - Custom dto as pageable.
   * @param hisUrlType - His url type DESKTOP/WEB based on config settings.
   */
  public getPageableContent(
    customDtoAsPageable?: string,
    hisUrlType?: HisUrlType,
  ) {
    this.pagination.dataList$ = combineLatest([
      this.searchTextControl.valueChanges.pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => this.resetPage()),
        startWith(this.searchTextControl.value),
      ),
      this.filterUtil?.historyFilterFormGroup && this.changeFilterApply
        ? combineLatest([
            this.filterUtil.historyFilterFormGroup.valueChanges.pipe(
              debounceTime(200),
              distinctUntilChanged(),
              tap(() => this.resetPage()),
              startWith([null]),
            ),
          ]).pipe(
            debounceTime(200),
            distinctUntilChanged(),
            map((filterData) => {
              return filterData;
            }),
          )
        : this.pagination.filterData.pipe(
            startWith([null]),
            debounceTime(200),
            map((filterData) => {
              this.resetPage();
              return filterData;
            }),
          ),

      this.sort
        ? this.sort?.sortChange.pipe(
            debounceTime(200),
            distinctUntilChanged(),
            tap(() => {
              this.sortedDirection = this.sort.direction;
              this.resetPage();
            }),
            startWith({
              active: this.pagination.activeColumn,
              direction: this.pagination.direction ?? "asc",
            }),
          )
        : of(null),

      this.paginator
        ? this.paginator.page.pipe(
            startWith({
              length: this.defaultPage.length,
              pageIndex: this.defaultPage.pageIndex,
              pageSize: this.defaultPage.pageSize,
              previousPageIndex: this.defaultPage.previousPageIndex,
            }),
            distinctUntilChanged(),
            tap((pageEvent: PageEvent) => {
              this.defaultPage = {
                length: pageEvent.length,
                pageIndex: pageEvent.pageIndex,
                pageSize: pageEvent.pageSize,
                previousPageIndex:
                  pageEvent.previousPageIndex ?? pageEvent.pageIndex,
              };

              if (this.pagination.url) {
                this.paginationServiceAbsMasters.savePageState(
                  this.pagination.url,
                  {
                    length: pageEvent.length,
                    pageIndex: pageEvent.pageIndex,
                    pageSize: pageEvent.pageSize,
                  },
                );
              }
            }),
          )
        : of(null),
    ]).pipe(
      debounceTime(400),
      distinctUntilChanged(),
      filter(() =>
        this.filterUtil?.historyFilterFormGroup
          ? this.filterUtil.historyFilterFormGroup.valid
          : true,
      ),
      map((data) => ({
        searchText: data[0],
        filterData: data[1],
        matSort: data[2],
        pageEvent: data[3],
      })),
      switchMap((filterValue) =>
        this.getPageableObservable(
          filterValue as unknown as CombineFilterData,
          hisUrlType,
        ),
      ),
      map((data) => {
        if (data) {
          if (this.scrollRef) {
            this.scrollRef.scrollTo({ top: 0, left: 0 });
          }
          if ("content" in data) {
            this.pageable = data as Page;
            this.setLastModifiedRecord(this.pagination, data);
            return this.pageable.content as Array<any>;
          } else if (customDtoAsPageable) {
            if (!isPresent(data[customDtoAsPageable])) {
              const page = new Page();
              this.pagination.nonPageableObj = null;
              this.pageable = page;
            } else {
              this.pagination.nonPageableObj = data;
              this.pageable = data[customDtoAsPageable] as Page;
            }
            return this.pageable?.content ?? ([] as Array<any>);
          }
          // This line is added for RML Lis
          else {
            return data;
          }
          this.pageable = new Page();
          return [];
        }
        return [];
      }),
      share(),
    );

    // // Subscribe to the observable
    // this.pagination.dataList$.subscribe((data) => {
    //   console.log('Called....')
    //   console.log(data);
    //   // You can handle the emitted data here
    // });
  }

  /**
   * @description - Filter  list.
   */
  public getFilterOptions(
    filterList: any[],
    formControl: AbstractControl,
    departmentObservable: Observable<any[]>,
  ) {
    return formControl.valueChanges.pipe(
      startWith(""),
      map((inputValue) => this.filterList(filterList, inputValue)),
    );
  }

  /**
   * @description - Filter list.
   * @param filterResult - Array of objects to filter.
   * @param inputValue - Keyup values used for filtering.
   */
  public filterList(filterResult: any[], inputValue: any) {
    const filterValue =
      typeof inputValue === "string"
        ? inputValue.toLowerCase()
        : typeof inputValue === "object" && inputValue.name
          ? inputValue.name.toLowerCase()
          : "";

    return filterResult.filter((item) =>
      item.name.toLowerCase().includes(filterValue),
    );
  }

  /**
   * @description - Search text for page.
   * @param typedValue - keyup value.
   * @param inputRef - Html input element.
   */
  public searchPage(typedValue: any, inputRef?: HTMLInputElement) {
    if (inputRef) {
      inputRef.value = "";
    }
    const searchText = (typedValue.srcElement || typedValue.target)
      ?.value as string;
    this.searchInDataTable.next(searchText ? searchText.trim() : "");
    this.searchTextControl.patchValue(searchText);
  }

  /**
   * @description - Clear Search Text.
   * @param inputRef - Html input element.
   */
  public clearSearchText(inputRef: HTMLInputElement) {
    if (inputRef) {
      inputRef.value = "";
    }
    this.searchInDataTable.next("");
    this.searchTextControl.patchValue(null);
  }

  /**
   * @description - clear form
   */
  public clearForms(rasterInit: RasterInit) {
    rasterInit.clearForms();
  }

  /**
   * @description - Assign filter states after page navigation.
   * @param - Paginator / Sort / Search text.
   */
  public assignPaginatorAndSort({
    paginator,
    sort,
    searchText,
  }: {
    paginator: MatPaginator;
    sort: MatSort;
    searchText: string;
  }) {
    if (paginator) {
      if (this.isRetainInSamePage) {
        // this.pageRetained = {length: paginator.length, pageIndex: paginator.pageIndex,
        //    pageSize: paginator.pageSize, previousPageIndex: paginator.pageIndex};
        this.defaultPage.length = paginator.length;
        this.defaultPage.pageIndex = paginator.pageIndex;
        this.defaultPage.pageSize = paginator.pageSize;
        this.defaultPage.previousPageIndex = paginator.pageIndex;
      } else {
        this.defaultPage.length = 0;
        this.defaultPage.pageIndex = 0;
        this.defaultPage.pageSize = defaultPageSize;
        this.defaultPage.previousPageIndex = -1;
      }
    }
    if (sort) {
      if (this.isRetainInSamePage) {
        this.pagination.activeColumn = sort.active;
        this.pagination.direction = sort.direction;
      } else {
        this.pagination.activeColumn = sort.active;
        this.pagination.direction = sort.direction;
      }
    }
    if (isPresentString(searchText)) {
      this.searchInDataTable.next(searchText);
      this.searchTextControl.patchValue(searchText);
    }
  }

  /**
   * @description - Reset page to first page.
   */
  public resetPage() {
    if (isPresent(this.paginator)) {
      const resetPage: PageEvent = {
        length: this.paginator.length,
        pageIndex: 0,
        pageSize: this.paginator.pageSize || defaultPageSize,
        previousPageIndex: this.paginator.pageIndex,
      };

      this.defaultPage = resetPage;

      this.paginator.pageIndex = 0;
      this.paginator.pageSize = resetPage.pageSize;

      this.paginator.page.next(resetPage);

      // Since filters/search/sort changed, the old retained page
      // should no longer be restored.
      if (this.pagination.url) {
        this.paginationServiceAbsMasters.savePageState(this.pagination.url, {
          length: resetPage.length,
          pageIndex: 0,
          pageSize: resetPage.pageSize,
        });
      }

      if (this.scrollRef) {
        this.scrollRef.scrollTo({ top: 0 });
      }
    }
  }

  /**
   * @description - Delete dialog.
   * @param selectedObject - Dialog data.
   * @param title - Dialog title.
   * @param deleteUrl - Delete url.
   * @param rasterInit - Raster init.
   * @param contentName - Dialog content details.
   */
  public showDeleteAlertMessage(
    selectedObject: any,
    title: string,
    deleteUrl: string,
    rasterInit: RasterInit,
    contentName: string,
  ) {
    const dialogData = { selectedObject, title, url: deleteUrl, contentName };
    const dialogRef = this.deleteDialog.open(
      DeletePopupComponent,
      setDialogConfig(dialogData, "300px", null, true, true),
    );
    dialogRef.afterClosed().subscribe(() => {
      this.clearForms(rasterInit);
    });
    return dialogRef;
  }

  public cancelAlertMessage(
    selectedObject: any,
    title: string,
    updateUrl: string,
    rasterInit: RasterInit,
    contentName: string,
  ) {
    const dialogData = { selectedObject, title, url: updateUrl, contentName };
    const dialogRef = this.deleteDialog.open(
      ConfirmationDialogComponent,
      setDialogConfig(dialogData, "300px", null, true, true),
    );
    dialogRef.afterClosed().subscribe(() => {
      // this.clearForms(rasterInit);
    });
    return dialogRef;
  }

  /**
   * @description - Reset to first page / viewed page.
   */
  public resetOrRetainPage() {
    if (this.isRetainInSamePage) {
      // Is page retain in the same page
      this.paginator.page.next({
        length: this.paginator.length,
        pageIndex: this.paginator.pageIndex,
        pageSize: this.paginator.pageSize,
        previousPageIndex: this.paginator.pageIndex,
      });
    } else {
      this.paginator.page.next({
        length: 0,
        pageIndex: 0,
        pageSize: defaultPageSize,
        previousPageIndex: this.paginator.pageIndex,
      });
      this.paginator.pageIndex = 0;
      this.paginator.pageSize = defaultPageSize;
    }
  }

  /**
   * @description - Reset page after delete operation.
   */
  public resetPageAfterDelete() {
    // Previouly used for reference.
    // Has no next page then first page moved.
    // if (!this.paginator.hasNextPage() && ((this.paginator.length % this.paginator.pageSize) === 1)) {
    //   this.paginator.firstPage(); // Move to the first page if not already there.
    // } else {
    // }
    if (
      this.paginator.pageIndex !== 0 &&
      this.paginator.length % this.paginator.pageSize === 1 &&
      !isPresentString(this.searchInDataTable.value)
    ) {
      this.paginator.pageIndex -= 1;
    }
    this.paginator.page.next({
      length: this.paginator.length,
      pageIndex: this.paginator.pageIndex,
      pageSize: this.paginator.pageSize,
      previousPageIndex: this.paginator.pageIndex,
    });
  }

  /**
   * @description - Construct url for page request
   * @param requestUrl - service base url for pagination service
   * @param onChangeFilterApply - On change filter apply.
   */
  protected constructPaginationUrl(
    requestUrl: string,
    onChangeFilterApply = false,
  ) {
    this.pagination.url = requestUrl;
    this.changeFilterApply = onChangeFilterApply;

    // Restore previously retained page for this URL
    const savedPage = this.paginationServiceAbsMasters.getPageState(requestUrl);

    if (savedPage) {
      this.defaultPage = {
        length: savedPage.length,
        pageIndex: savedPage.pageIndex,
        pageSize: savedPage.pageSize,
        previousPageIndex: savedPage.pageIndex,
      };
    }
  }

  /**
   * @description - Highlight last modified row.
   * @param pagination - Pagination
   * @param page - Page.
   */
  private setLastModifiedRecord(pagination: Pagination, page: Page) {
    if (isPresent(pagination.lastModifiedObject) && page.content.length) {
      let isDataExists = false;
      for (let i = 0; i < page.content.length; i++) {
        const paginatedContentId =
          this.paginationServiceAbsMasters.extractUniqueId(page.content[i]);
        const lastModifiedObjectId =
          this.paginationServiceAbsMasters.extractUniqueId(
            pagination.lastModifiedObject,
          );
        if (paginatedContentId === lastModifiedObjectId) {
          page.content.splice(i, 1);
          page.content.splice(0, 0, pagination.lastModifiedObject);
          isDataExists = true;
          break;
        }
      }
      if (!isDataExists) {
        page.content.splice(0, 1);
        page.content.splice(0, 0, pagination.lastModifiedObject);
      }
      pagination.isHighlight = true;
    }

    if (!isPresent(pagination.lastModifiedObject)) {
      pagination.isHighlight = false;
    }
    pagination.lastModifiedObject = null;
  }

  /**
   * @description - Get pageable content.
   * @param combineFilterData - Combine filter data.
   * @param hisUrlType - Using his url type by pass external url.
   */
  public showMessages(matSnackBar: MatSnackBar, message: string) {
    const disMissMsec = 3000;
    return matSnackBar.open(message, "close", {
      duration: disMissMsec,
      horizontalPosition: "right",
      verticalPosition: "top",
    });
  }

  private getPageableObservable(
    combineFilterData: CombineFilterData,
    hisUrlType?: HisUrlType,
  ): Observable<any> {
    const isHisDesktop = hisUrlType ? hisUrlType === HisUrlType.desktop : false;
    this.pagination.searchValue = combineFilterData.searchText?.trim();
    if (combineFilterData.pageEvent) {
      this.paginator.pageIndex = combineFilterData.pageEvent.pageIndex;
      this.paginator.pageSize = combineFilterData.pageEvent.pageSize;
      this.pagination.page = combineFilterData.pageEvent;
    } else {
      this.pagination.page = this.paginator;
    }
    let filterMap = new Map<string, string>();
    if (
      combineFilterData.filterData &&
      (combineFilterData.filterData as Map<string, string>).size > 0
    ) {
      filterMap = combineFilterData.filterData as Map<string, string>;
    } else if (
      combineFilterData.filterData &&
      !(combineFilterData.filterData instanceof Map)
    ) {
      filterMap = this.filterUtil.getHistoryFiltersParams(
        this.filterUtil.historyFilters,
        isHisDesktop,
      );
    }
    this.pagination.sort = this.sort;
    const loading$ = timer(2000, 1000).pipe(
      map((i) => !i),
      takeWhile<boolean>(Boolean, true),
      startWith(false),
      tap(() => (this.loading = of(true))),
    );
    return combineLatest([
      this.coreApiServiceAbsMasters.searchByPageable(
        this.pagination.url,
        this.paginationServiceAbsMasters.getParams(this.pagination, filterMap),
      ),
      loading$,
    ]).pipe(
      takeWhile(([data, loading]) => !data || loading, true),
      map(([data, loading]) => (loading ? null : data)),
      distinctUntilChanged(),
      tap(() => (this.loading = of(false))),
      catchError((error: HttpErrorResponse) => {
        this.loading = of(false);
        showErrorMessage(this.matSnackBar, error);
        return of([]);
      }),
    );
  }

  public setValidation(formControl: AbstractControl) {
    formControl.valueChanges
      .pipe(startWith(""), debounceTime(200), pairwise())
      .subscribe(([preValue]) => {
        if (preValue && typeof preValue === "object") {
          formControl.setValue(null, { emitEvent: true });
        }
        if (isPresentStringType(formControl.value)) {
          formControl.setErrors({
            invalidValue: true,
          });
        }
      });
  }

  public loadEntities(
    formControl: AbstractControl,
    nextPageObservable: Observable<any>,
    getUrl: string,
  ): Observable<any[]> {
    return formControl.valueChanges.pipe(
      startWith(""),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((filterValue) => {
        if (typeof formControl.value !== "object" || !formControl.value) {
          let currentPage = 1;
          return nextPageObservable.pipe(
            startWith(currentPage),
            exhaustMap((_) =>
              this.getPageableData(getUrl, currentPage, formControl?.value),
            ),
            tap(() => currentPage++),
            takeWhile((page) => !!page?.length, true),
            scan(
              (allEntities: any[], newEntities) =>
                allEntities.concat(newEntities),
              [],
            ),
          );
        }
        return of([]);
      }),
    );
  }

  getPageableData(
    apiUrl: string,
    page: number,
    searchValue: any,
  ): Observable<any[]> {
    const mapParam = new Map();
    mapParam.set("page", page - 1);
    mapParam.set("size", ten);
    mapParam.set("sort", "name,asc");

    const isString =
      typeof searchValue === "string" &&
      searchValue?.length >= minimumOneCharSearch;
    if (isString) {
      mapParam.set("searchText", searchValue);
    }
    return this.coreApiServiceAbsMasters
      .searchTypedValue(apiUrl, mapParam)
      .pipe(
        catchError((error) => {
          showErrorMessage(this.matSnackBar, error, false);
          return of([]);
        }),
        map((response) => response.content),
      );
  }
}
