import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostBinding,
  OnDestroy,
  OnInit,
  QueryList,
  Renderer2,
  ViewChild,
  ViewChildren,
  signal,
} from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { MatPaginator } from "@angular/material/paginator";
import { NumericDialogComponent } from "./numeric-dialog/numeric-dialog.component";
import { TestListDialogComponent } from "./test-list-dialog/test-list-dialog.component";
import { ResultEntryFormComponent } from "./result-entry-form/result-entry-form.component";
import { AbstractMastersDirective } from "../../masters/base/abstract-masters.directive";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { PaginationService } from "src/app/supporting_files/shared/services/common/pagination.service";
import { Router } from "@angular/router";
import { HttpCoreApiService } from "src/app/supporting_files/shared/services/common/http-core-api.service";
import { MatSnackBar } from "@angular/material/snack-bar";
import { LabPatient } from "src/app/supporting_files/shared/models/labpatient";
import { HttpParams } from "@angular/common/http";
import {
  isPresent,
  showErrorMessage,
  updateUserDetailsWithoutDate,
} from "src/app/supporting_files/shared/util/raster-utils";
import { lisBaseUrl } from "src/app/supporting_files/shared/util/constants";
import { isPresentAndHasValue } from "src/app/supporting_files/shared/components/breadcrumb/breadcrumb.component";
import { Location } from "@angular/common";
import { SampleItemDto } from "src/app/supporting_files/shared/models/sampleItem-dto";
import { ConfirmResultsComponent } from "./confirm-results/confirm-results.component";
import { LabPatientSample } from "src/app/supporting_files/shared/models/labPatientSample";
import { DeltaCheckComponent } from "../delta-check/delta-check.component";
import {
  LabPatientSampleItemStatusList,
  LabPatientSampleStatus,
  ResultTypesList,
} from "src/app/supporting_files/shared/util/common-list";
import { ChangeMethodologyDialogComponent } from "./change-methodology-dialog/change-methodology-dialog.component";
import { ChartViewerComponent } from "../chart-viewer/chart-viewer.component";
import { ResultEditorComponent } from "./result-editor/result-editor.component";
import { RoleService } from "src/app/supporting_files/shared/services/role.service";
import { BillItem } from "src/app/supporting_files/shared/models/bill-item";
import { GeneralTemplateComponent } from "./general-template/general-template.component";
import { PrintTemplateEnum } from "src/app/supporting_files/shared/enums/print-template-enum.enum";
import { TranslateService } from "@ngx-translate/core";
import { DomSanitizer } from "@angular/platform-browser";

@Component({
  selector: "app-result-entry",
  templateUrl: "./result-entry.component.html",
  styleUrls: ["./result-entry.component.scss"],
})
export class ResultEntryComponent
  extends AbstractMastersDirective
  implements OnInit, AfterViewInit, OnDestroy
{
  displayedColumns1: string[] = ["sample", "type", "receivedTime", "status"];
  displayedColumns: string[] = [
    "status",
    "#",
    "sampleNo",
    "department",
    "test",
    "value",
    "unit",
    "range",
    "equipment",
    "comment",
    "action",
  ];
  displayedColumnsForMaterial: string[] = ["id", "code", "PackageName"];
  @HostBinding("class.full-height") fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChildren("focusDiv") focusDivs!: QueryList<ElementRef>;
  public resultEntryFrom!: FormGroup;
  public loadData: boolean = false;

  public resultTypesList = ResultTypesList;
  public labPatientSampleItemStatus = LabPatientSampleItemStatusList;

  //Mat Table Variables
  public labPatientSampleDataSource: LabPatientSample[] = [];
  public labPatientSampleItemDataSource: SampleItemDto[] = [];
  public billItemDataSource: BillItem[] = [];
  public labPatient = new LabPatient();
  public sampleItemDto = new SampleItemDto();
  public printTemplateEnum = PrintTemplateEnum.labReport;
  remarksControl = new FormControl();

  //Essential URLs
  private labPatientSampleUrl =
    lisBaseUrl + "get-labpatientsample-by-labnumber";
  private labPatientSampleItemUrl = lisBaseUrl + "findpatientData";
  private labPatientSampleItemSaveUrl = lisBaseUrl + "updatelabsampleitem";
  private billItemUrl = lisBaseUrl + "get-billitem-billnumber";

  selectedTab: "sample" | "package" = "sample";

  // Component essential Variables
  public isFilterApplied = true;
  private defaultSearchColumn = "searchText";
  public defaultSortColumn = "name";
  public confirmDisable: boolean = false;
  public saveSpinner: boolean = false;
  public labPatientSampleStatus = LabPatientSampleStatus;

  constructor(
    private formBuilder: FormBuilder,
    private paginationService: PaginationService,
    public router: Router,
    private location: Location,
    public dialog: MatDialog,
    private coreApiService: HttpCoreApiService,
    private changeDetectorRef: ChangeDetectorRef,
    public matSnackBar: MatSnackBar,
    public renderer2: Renderer2,
    private sanitizer: DomSanitizer,
    private translateService: TranslateService,
    public roleService: RoleService,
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
    const labPatient =
      this.router.getCurrentNavigation()?.extras?.state?.["labPatient"];
    if (labPatient) {
      this.labPatient = Object.assign({}, labPatient);
      console.log(this.labPatient);
      this.loadLabPatientSample();
      this.loadMaterial();
    } else {
      this.location.back();
    }
  }

  ngAfterViewInit() {
    this.changeDetectorRef.detectChanges();
    setTimeout(() => {
      if (this.focusDivs.first) {
        this.focusDivs.first.nativeElement.firstChild.focus();
      }
    }, 500);
  }

  private loadLabPatientSample() {
    let params: HttpParams = new HttpParams();
    params = params.append("labNumber", this.labPatient.number);
    this.loadData = true;
    this.coreApiService.getAll(
      this.labPatientSampleUrl,
      (labPatientSample: LabPatientSample[]) => {
        if (isPresentAndHasValue(labPatientSample)) {
          this.labPatientSampleDataSource = labPatientSample;
          this.loadLabPatientSampleItem(labPatientSample[0]);
        } else {
          this.loadData = false;
        }
      },
      (error) => {
        this.loadData = false;
        showErrorMessage(this.matSnackBar, error);
      },
      params,
    );
  }

  private loadMaterial() {
    let params: HttpParams = new HttpParams();
    params = params.append("billNumber", this.labPatient.billNumber.toString());
    this.loadData = true;
    this.coreApiService.getAll(
      this.billItemUrl,
      (billItem: BillItem[]) => {
        if (isPresentAndHasValue(billItem)) {
          this.billItemDataSource = billItem;
          console.log(this.billItemDataSource);
        }
      },
      (error) => {
        showErrorMessage(this.matSnackBar, error);
      },
      params,
    );
  }

  private loadLabPatientSampleItem(labPatientSample: LabPatientSample) {
    let params: HttpParams = new HttpParams();
    params = params.append("labNumber", labPatientSample.labNumber);
    this.coreApiService.getAll(
      this.labPatientSampleItemUrl,
      (labPatientSampleItem: SampleItemDto[]) => {
        if (isPresentAndHasValue(labPatientSampleItem)) {
          this.labPatientSampleItemDataSource = labPatientSampleItem;
          this.loadData = false;
        } else {
          this.loadData = false;
        }
      },
      (error) => {
        showErrorMessage(this.matSnackBar, error);
      },
      params,
    );
  }

  public openResultValue(value: SampleItemDto, index: number) {
    if (!this.roleService.hasAnyRole(["Result Entry"])) {
      this.showMessages(
        this.matSnackBar,
        "You don't have the rights for Result Entry.",
      );
      return;
    }

    if (
      value.status == 4 &&
      !this.roleService.hasAnyRole(["Confirmed Result Edit"])
    ) {
      this.showMessages(
        this.matSnackBar,
        "You don't have the rights to edit a confirmed test.",
      );
      return;
    }

    if (
      value.status == 5 &&
      !this.roleService.hasAnyRole(["Printed Result Edit"])
    ) {
      this.showMessages(
        this.matSnackBar,
        "You don't have the rights to edit a printed test.",
      );
      return;
    }

    this.sampleItemDto = value;
    const type = value.resultType;
    this.confirmDisable = true;
    if (type === 0 || type === 1 || type === 3) {
      this.openNumericDialog(JSON.parse(JSON.stringify(value)), index);
    } else if (type === 2) {
      this.openTestDialog(JSON.parse(JSON.stringify(value)), index);
    } else if (type === 5) {
      this.openResultEditor(JSON.parse(JSON.stringify(value)), index);
    } else if (type === 4) {
      this.openResultFormDialog(JSON.parse(JSON.stringify(value)), index);
    } else if (type === 6) {
      console.log("inside template 6");

      this.openGeneralTemplate(JSON.parse(JSON.stringify(value)), index);
    }
  }

  ngOnInit(): void {
    if (isPresent(this.labPatient?.remarks)) {
      this.remarksControl.setValue(this.labPatient.remarks);
    }
  }

  openNumericDialog(value: SampleItemDto, index: number): void {
    const dialogRef = this.dialog.open(NumericDialogComponent, {
      data: { name: "Lab", object: value },
      width: "400px",
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((testValue) => {
      if (testValue) {
        // this.labPatientSampleItemDataSource[index] = testValue;
        // this.labPatientSampleItemDataSource = [...this.labPatientSampleItemDataSource];
        this.loadLabPatientSample();
        this.confirmDisable = true;
        this.changeDetectorRef.detectChanges();
      }
      this.setFocus(index);
    });
  }

  openTestDialog(value: SampleItemDto, index: number): void {
    const dialogRef = this.dialog.open(TestListDialogComponent, {
      data: { name: "Test", object: value },
      width: "300px",
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((testValue) => {
      if (testValue) {
        // this.labPatientSampleItemDataSource[index] = testValue;
        // this.labPatientSampleItemDataSource = [...this.labPatientSampleItemDataSource];
        this.loadLabPatientSample();
        this.confirmDisable = true;
        this.changeDetectorRef.detectChanges();
      }
      this.setFocus(index);
    });
  }

  openResultFormDialog(value: SampleItemDto, index: number): void {
    const dialogRef = this.dialog.open(ResultEntryFormComponent, {
      data: { name: "Test", object: value, patient: this.labPatient },
      width: "100%",
      height: "95%",
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((testValue) => {
      if (testValue) {
        // this.labPatientSampleItemDataSource[index] = testValue;
        // this.labPatientSampleItemDataSource = [...this.labPatientSampleItemDataSource];
        this.loadLabPatientSample();
        this.confirmDisable = true;
        this.changeDetectorRef.detectChanges();
      }
      this.setFocus(index);
    });
  }

  openGeneralTemplate(value: SampleItemDto, index: number): void {
    const dialogRef = this.dialog.open(GeneralTemplateComponent, {
      width: "100%",
      height: "95%",
      disableClose: true,
      data: { object: value, patient: this.labPatient },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadLabPatientSample();
        this.confirmDisable = true;
        this.changeDetectorRef.detectChanges();
      }
      this.setFocus(index);
    });
  }

  openResultEditor(value: SampleItemDto, index: number): void {
    const dialogRef = this.dialog.open(ResultEditorComponent, {
      data: { name: "Test", object: value, patient: this.labPatient },
      width: "100%",
      height: "95%",
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((testValue) => {
      if (testValue) {
        // this.labPatientSampleItemDataSource[index] = testValue;
        // this.labPatientSampleItemDataSource = [...this.labPatientSampleItemDataSource];
        this.loadLabPatientSample();
        this.confirmDisable = true;
        this.changeDetectorRef.detectChanges();
      }
      this.setFocus(index);
    });
  }

  public save() {
    this.labPatientSampleItemDataSource.forEach((obj: SampleItemDto) => {
      updateUserDetailsWithoutDate(obj);
    });
    let params: HttpParams = new HttpParams();
    params = params.append("labPatientId", this.labPatient.id);
    if (isPresent(this.remarksControl.value)) {
      params = params.append("remarks", this.remarksControl.value);
    } else {
      params = params.append("remarks", "");
    }
    this.saveSpinner = true;
    this.coreApiService.update(
      this.labPatientSampleItemSaveUrl,
      this.labPatientSampleItemDataSource,
      (updatedSampleItem: SampleItemDto[]) => {
        this.saveSpinner = false;
        this.showMessages(this.matSnackBar, "Results Saved Successfully...");
        this.loadLabPatientSample();
        this.confirmDisable = false;
      },
      (error) => {
        this.saveSpinner = false;
        showErrorMessage(this.matSnackBar, error);
      },
      params,
    );
  }

  public ConfirmResults() {
    const dialogRef = this.dialog.open(ConfirmResultsComponent, {
      width: "50%",
      height: "50%",
      disableClose: false,
      autoFocus: false,
      data: { object: this.labPatient },
    });
    dialogRef.afterClosed().subscribe((maptest) => {
      this.loadLabPatientSample();
      // this.confirmDisable = true;
    });
  }

  public viewDeltaCheck() {
    const dialogRef = this.dialog.open(DeltaCheckComponent, {
      width: "70%",
      height: "70%",
      disableClose: false,
      autoFocus: false,
      data: { object: this.labPatient },
    });
    dialogRef.afterClosed().subscribe((maptest) => {});
  }

  /**
   * @description - Set focus for required field.
   * @param index - Required index to set.
   */
  private setFocusForRequiredField(index: number) {
    for (
      let surveyIndex = index + 1;
      surveyIndex < this.focusValidators["_results"].length;
      surveyIndex++
    ) {
      if (
        (this.focusValidators["_results"][surveyIndex]["element"].nativeElement
          .required &&
          !this.focusValidators["_results"][surveyIndex]["element"]
            .nativeElement.disabled) ||
        this.focusValidators["_results"][surveyIndex].inputRef
      ) {
        this.keyManager.setActiveItem(surveyIndex);
        return;
      }
    }
  }

  public openMethodologyChangeDialog(value: SampleItemDto) {
    const dialogRef = this.dialog.open(ChangeMethodologyDialogComponent, {
      data: { name: "Lab", object: value },
      width: "450px",
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((testValue) => {
      if (testValue) {
        this.loadLabPatientSample();
      }
    });
  }

  public getsampleStatus(key: number) {
    return this.labPatientSampleStatus[key].value;
  }

  public viewChart() {
    const dialogRef = this.dialog.open(ChartViewerComponent, {
      width: "70%",
      height: "70%",
      disableClose: false,
      autoFocus: false,
      data: { object: this.labPatient },
    });
    dialogRef.afterClosed().subscribe((data) => {});
    // const labPatientData = this.labPatient;
    // this.router.navigate(["worklist/delta-check"], { state: { labPatientData } });
  }

  handleEnterKey(element: any, index: number): void {
    console.log(element);

    this.openResultValue(element, index);
  }

  public setFocus(index: number) {
    // Defer focusing until the DOM is updated
    setTimeout(() => {
      let nextIndex = index + 1;
      if (nextIndex >= this.focusDivs.length) {
        nextIndex = 0;
      }

      const nextElement = this.focusDivs["_results"][index];
      if (nextElement) {
        nextElement.nativeElement.firstChild.focus();
      }
    });
  }

  getStatusColor(statusKey: number): string {
    const status = LabPatientSampleItemStatusListt.find(
      (item) => item.key === statusKey,
    );
    return status?.color || "#9e9e9e";
  }
}

export const LabPatientSampleItemStatusListt = [
  { key: 0, value: "PENDING", color: "#ff9800" },
  { key: 1, value: "SAMPLE_COLLECTED", color: "#795548" },
  { key: 2, value: "IN_PROGRESS", color: "#ffc107" },
  { key: 3, value: "RESULT_READY", color: "#2196f3" },
  { key: 4, value: "RESULT_CONFIRMED", color: "#4caf50" },
  { key: 5, value: "RESULT_PRINTED", color: "#3f51b5" },
  { key: 6, value: "RESULT_DELIVERED", color: "#673ab7" },
  { key: 7, value: "CANCELLED", color: "#f44336" },
  { key: 8, value: "DELETED", color: "#9e9e9e" },
];
