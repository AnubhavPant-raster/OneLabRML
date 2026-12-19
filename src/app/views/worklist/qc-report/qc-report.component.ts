import {
  AfterViewInit,
  Component,
  HostBinding,
  OnInit,
  ViewChild,
} from "@angular/core";

import { AbstractMastersDirective } from "../../masters/base/abstract-masters.directive";
import { MatPaginator } from "@angular/material/paginator";
import { lisBaseUrl } from "src/app/supporting_files/shared/util/constants";
import { HttpCoreApiService } from "src/app/supporting_files/shared/services/common/http-core-api.service";
import { MatSnackBar } from "@angular/material/snack-bar";
import { MatDialog } from "@angular/material/dialog";
import { FormBuilder, FormControl } from "@angular/forms";
import { PaginationService } from "src/app/supporting_files/shared/services/common/pagination.service";
import { TranslateService } from "@ngx-translate/core";
import { DomSanitizer } from "@angular/platform-browser";
import { HttpParams } from "@angular/common/http";
import { showErrorMessage } from "src/app/supporting_files/shared/util/raster-utils";

@Component({
  selector: "app-qc-report",
  templateUrl: "./qc-report.component.html",
  styleUrls: ["./qc-report.component.scss"],
})
export class QcReportComponent
  extends AbstractMastersDirective
  implements OnInit, AfterViewInit
{
  @HostBinding("class.full-height") fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  qcUrl = lisBaseUrl + "qc-results";
  equipmentUrl = lisBaseUrl + "get-equipments";

  displayedColumns: string[] = [
    "id",
    "date",
    "equipment",
    "test",
    "lot",
    "result",
  ];

  hideFilters = false;

  equipmentControl = new FormControl();
  filteredEquipmentList: any[] = [];
  selectedEquipmentId: number | null = null;

  constructor(
    private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    public dialog: MatDialog,
    public formBuilder: FormBuilder,
    private paginationService: PaginationService,
    private translateService: TranslateService,
    public sanitizer: DomSanitizer,
  ) {
    super(
      coreApiService,
      paginationService,
      matSnackBar,
      dialog,
      formBuilder,
      translateService,
      sanitizer,
      true,
    );
  }

  ngOnInit(): void {
    this.filterUtil.setTodayDateAsInitialDate();
    this.filterUtil.isDynamicParam = false;

    this.loadEquipments();

    this.equipmentControl.valueChanges.subscribe((value: any) => {
      const searchText = typeof value === "string" ? value : value?.name || "";

      this.loadEquipments(searchText);
    });
  }

  ngAfterViewInit(): void {
    super.ngAfterViewInit();
    this.initPaginator();
  }

  private initPaginator() {
    this.constructPaginationUrl(this.qcUrl, true);
    this.getPageableContent();
  }

  applyFilters() {
    const mapParams = this.filterUtil.constructMapParamsForFilters();

    let queryParams = "";

    mapParams.forEach((value: any, key: any) => {
      if (value !== null && value !== undefined && value !== "") {
        queryParams += `${key}=${value}&`;
      }
    });

    if (this.selectedEquipmentId) {
      queryParams += `equipment=${this.selectedEquipmentId}&`;
    }

    this.pagination.url = this.qcUrl + "?" + queryParams;

    this.constructPaginationUrl(this.pagination.url, true);
    this.getPageableContent();
  }

  resetFilters() {
    this.filterUtil.historyFilterFormGroup.reset();
    this.filterUtil.setTodayDateAsInitialDate();

    this.equipmentControl.reset();
    this.selectedEquipmentId = null;

    this.applyFilters();
  }

  loadEquipments(searchText: string = "") {
    let params = new HttpParams().set("page", "0").set("size", "50");

    if (searchText) {
      params = params.set("searchText", searchText);
    }

    this.coreApiService.getAll(
      this.equipmentUrl,
      (response: any) => {
        this.filteredEquipmentList = response?.content || [];
      },
      (error) => {
        showErrorMessage(this.matSnackBar, error);
      },
      params,
    );
  }

  displayEquipmentFn(equipment: any): string {
    return equipment ? equipment.name : "";
  }

  onEquipmentSelect(equipment: any) {
    this.selectedEquipmentId = equipment.id;
    this.applyFilters();
  }

  getQcStatus(flag: number): string {
    switch (flag) {
      case 0:
        return "READY";
      case 1:
        return "PASS";
      case 2:
        return "FAIL";
      default:
        return "---";
    }
  }
}
