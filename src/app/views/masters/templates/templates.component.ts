import { AfterViewInit, ChangeDetectorRef, Component, HostBinding, OnInit, Renderer2, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { AbstractControl, FormBuilder, FormControl, FormGroup, NgForm, Validators } from '@angular/forms';
import { LabTemplates } from 'src/app/supporting_files/shared/models/template';
import { RasterInit } from '../base/raster-init';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { setUserDetailsWithoutDate, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { MyErrorStateMatcher } from '../base/error-state-matcher';





@Component({
  selector: 'app-templates',
  templateUrl: './templates.component.html',
  styleUrls: ['./templates.component.scss']
})
export class TemplatesComponent extends AbstractMastersDirective implements OnInit, AfterViewInit {
  //Essential Object Initialising.
  public templateForm!: FormGroup;
  public rasterInit!: RasterInit;
  public antibioticForm!: FormGroup;
  public templates = new LabTemplates();
  public formOnSubmit = false;
  public matcher = new MyErrorStateMatcher();

  // Sorting Variable declaration.
  public defaultSortColumn = 'name';

  //Department Url
  public templateUrl = lisBaseUrl + 'get-templates';
  public templateSaveUrl = lisBaseUrl + 'add-templates';
  public templateUpdateUrl = lisBaseUrl + 'updatetemplate';
  private defaultSearchColumn = 'searchText';

  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  @ViewChild('templateNgForm') templateNgForm!: NgForm;

  //Mat Table Essential Components 
  public displayedColumns: string[] = ['id', 'type', 'name', 'orderNo', 'active'];
  public dataSource = new MatTableDataSource<LabTemplates>;


  constructor(private formBuilder: FormBuilder,
    private coreApiService: HttpCoreApiService,
    public errorSnackBar: MatSnackBar,
    public matSnackBar: MatSnackBar,
    public changeDetectorRef: ChangeDetectorRef,
    public renderer2: Renderer2,
    private paginationService: PaginationService) {
    super(coreApiService, paginationService, errorSnackBar)
    this.createFormGroup();
  }


  ngOnInit() {

  }

  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.initPaginator();
  }

  public restrictToTypesList = [
    { key: 0, value: 'Specimen' },
    { key: 1, value: 'Gramstain / Microscopic / Report' },
    { key: 2, value: 'Culture' },
    { key: 3, value: 'Isolate' },
    { key: 4, value: 'Remarks' },
    { key: 5, value: 'Comments' },
    { key: 6, value: 'Histo. Clinical Details' },
    { key: 7, value: 'Histo. Specimen' },
    { key: 8, value: 'Histo. Gross' },
    { key: 9, value: 'Histo. Microscopy' },
    { key: 10, value: 'Histo. Impression' },
    { key: 11, value: 'Histo. Immuno Histo Chemistry' },
    { key: 12, value: 'Histo. Cellularity' },
    { key: 13, value: 'Histo. Trials' },
    { key: 14, value: 'Histo. DC On 200 Cells' },
    { key: 15, value: 'Histo. Erythroid Series' },
    { key: 16, value: 'Histo. Myclid Series' },
    { key: 17, value: 'Histo. Megakaryocytes' },
    { key: 18, value: 'Histo. Lymphocytes' },
    { key: 19, value: 'Histo. Iron Stores' },
    { key: 20, value: 'Histo. Reticulocyte' },
    { key: 21, value: 'Histo. RBC' },
    { key: 22, value: 'Histo. WBC' },
    { key: 23, value: 'Histo. Platelets' },
    { key: 24, value: 'Histo. Fna' },
    { key: 25, value: 'Histo. Hemoparasites' },
    { key: 26, value: 'Histo. Immature Cells' },
    { key: 27, value: 'Histo. DC On 100 Cells' },
    { key: 28, value: 'Histo. DC On' },
    { key: 29, value: 'Histo. Volume' },
    { key: 30, value: 'Histo. Colour' },
    { key: 31, value: 'Histo. Ph' },
    { key: 32, value: 'Histo. Specific Gravity' },
    { key: 33, value: 'Histo. Total Proteins' },
    { key: 34, value: 'Histo. Cytology' },
    { key: 35, value: 'Histo. Parasites' },
    { key: 36, value: 'Histo. Differential Count' },
    { key: 37, value: 'Histo. Specimen Type' },
    { key: 38, value: 'Histo. Specimen Adequecy' },
    { key: 39, value: 'Histo. Tranzformation Zone' },
    { key: 40, value: 'Histo. Others' },
    { key: 41, value: 'Pcr. Truenat Beta CoV' },
    { key: 42, value: 'Pcr. Truenat SARS CoV-2' },
    { key: 43, value: 'Pcr. Viral Load' },
    { key: 44, value: 'Pcr. Specimen' },
    { key: 45, value: 'Pcr. Truenat HCV PCR' },
    { key: 46, value: 'Pcr. HCV RNA PCR Quantitative' },
    { key: 47, value: 'Pcr. ICMR' },
    { key: 48, value: 'Pcr. CT Value' },
    { key: 49, value: 'Pcr. Result' },
    { key: 50, value: 'Pcr. Rapid Antigen Test' },
    { key: 51, value: 'Pcr. SARS CoV-2' }
  ];


  public createFormGroup() {
    this.templateForm = this.formBuilder.group({
      type: ['', [Validators.required]],
      name: ['', [Validators.required]],
      orderNo: ['']
    });
  }



  /**
* @description - Invoking device list during initialization.
*/
  private initPaginator() {
    this.constructPaginationUrl(this.templateUrl);
    this.pagination.searchColumn = this.defaultSearchColumn;
    this.pagination.activeColumn = this.defaultSortColumn;
    this.getPageableContent();
  }


  private setTemplateDetails() {
    Object.entries(this.templateForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof LabTemplates;
      this.templates[unknownKey] = value as never;
    });
    this.templates.name = String(this.name.value).trim();
    this.formOnSubmit = true;
  }

  onSubmit() {
    if (this.templateForm.valid) {
      this.setTemplateDetails();
      if (this.templates.id) {
        this.update()
      }
      else {
        this.save()
      }
    }
    else {
      this.focusInvalidField();
    }
  }


  public edit(template: LabTemplates) {
    this.renderer2.addClass(this.scrollRef.nativeElement, 'hide-overflow');
    this.pagination.isHighlight = false;
    this.templates = Object.assign({}, template);
    this.templateForm.patchValue(this.templates);
    this.keyManager.setFirstItemActive();

  }

  /**
* @description - Reset container form and pageable content.
* @param container -labContainerType .
*/
  private resetTemplate(template: LabTemplates) {
    this.formOnSubmit = false;
    this.pagination.lastModifiedObject = template;
    this.resetPage();
    this.clearForms();
  }


  /**
* @description - Change detect of toggle.
* @param container - Selected container.
* @param event - Invoked when change event.
*/
  public activeInactiveClick(template: LabTemplates, event: MatSlideToggleChange) {
    template.active = event.checked;
    this.coreApiService.update(this.templateUpdateUrl, updateUserDetailsWithoutDate(template), (containerVal: LabTemplates) => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        template.active = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }


  /**
* @description - Invoke update container.
*/
  private update() {
    this.coreApiService.update(this.templateUpdateUrl, updateUserDetailsWithoutDate(this.templates), (template: LabTemplates) => {
      this.resetTemplate(template);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }


  /**
  * @description - Invoke adding device.
  */
  private save() {
    this.coreApiService.save(this.templateSaveUrl, setUserDetailsWithoutDate(this.templates), (template: LabTemplates) => {
      this.resetTemplate(template);
    }, (error) => {
      this.formOnSubmit = false;
      this.changeDetectorRef.markForCheck(); // DOM change detection not working so added
      showErrorMessage(this.matSnackBar, error);
    });
  }


  public get name(): AbstractControl {
    return this.templateForm.get('name') as AbstractControl;
  }

  /**
* @description - Clear forms.
*/
  public clearForms() {
    this.resetForms();
    if (this.scrollRef) {
      this.renderer2.removeClass(this.scrollRef.nativeElement, 'hide-overflow');
    }
    this.templates = new LabTemplates();
    this.keyManager.setFirstItemActive();

  }


  /**
* @description - reset forms - this is work around .reset is not working in Angular
*/
  private resetForms() {
    this.templateNgForm.resetForm();
  }

  public getResulType(value: number) {
    return this.restrictToTypesList[value].value;
  }


  /**
* @description - Method to focus invalid field.
*/
  private focusInvalidField() {
    const index = Object.keys(this.templateForm.controls).findIndex(key => this.templateForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }

}
