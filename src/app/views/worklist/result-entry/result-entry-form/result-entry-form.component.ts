import { FocusKeyManager } from '@angular/cdk/a11y';
import { HttpParams } from '@angular/common/http';
import { AfterViewInit, ChangeDetectorRef, Component, HostListener, Inject, OnInit, QueryList, Renderer2, ViewChild, ViewChildren, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { BehaviorSubject, debounceTime, distinctUntilChanged, Observable, of, startWith, switchMap } from 'rxjs';
import { isPresent } from 'src/app/app.component';
import { FocusDirective } from 'src/app/supporting_files/shared/directives/focus-directive.directive';
import { MicrobiologyReport } from 'src/app/supporting_files/shared/models/microbiology-report';
import { MicrobiologyReportDto } from 'src/app/supporting_files/shared/models/microbiology-report-dto';
import { SampleItemDto } from 'src/app/supporting_files/shared/models/sampleItem-dto';
import { LabTemplates } from 'src/app/supporting_files/shared/models/template';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { MicrobiologyInterpretation } from 'src/app/supporting_files/shared/util/common-list';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { MyErrorStateMatcher } from 'src/app/views/masters/base/error-state-matcher';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { AntibioticDto, OrganismDto } from 'src/app/supporting_files/shared/models/organism-dto';
import { NgScrollbar } from 'ngx-scrollbar';
import { LabPatient } from 'src/app/supporting_files/shared/models/labpatient';

@Component({
  selector: 'app-result-entry-form',
  templateUrl: './result-entry-form.component.html',
  styleUrls: ['./result-entry-form.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ResultEntryFormComponent implements OnInit, AfterViewInit {

  displayedColumns1: string[] = ['antibiotic', 'isolate1', 'mm'];
  displayedColumns2: string[] = ['organism', 'colonycount', 'action'];

  organisms$ = new BehaviorSubject<AbstractControl[]>([]);

  selectedOrganismIndex: number | null = null;
  selectedOrganism: string = '';
  selectedAntibiotics: FormArray = this.fb.array([]);
  filteredAntibiotics = this.selectedAntibiotics.controls;

  public searchControl = new FormControl();

  @ViewChild('scrollRef') scrollRef!: NgScrollbar;

  public microbiologyResultForm!: FormGroup;

  public sampleItem!: SampleItemDto;
  public labPatient!: LabPatient;
  public microbiologyReport = new MicrobiologyReport();
  public microbiologyReportDto = new MicrobiologyReportDto()
  public formOnSubmit = false;
  public loading = false;
  public interpretationOption = MicrobiologyInterpretation;
  public matcher = new MyErrorStateMatcher();

  public antibioticsList!: AntibioticDto[];
  public specimenList!: LabTemplates[];
  public gramStainList!: LabTemplates[];
  public cultureList!: LabTemplates[];
  public organismList!: LabTemplates[];
  public commentList!: LabTemplates[];
  public filteredSpecimens!: Observable<LabTemplates[]>;
  public filteredGramStains!: Observable<LabTemplates[]>;
  public filteredCulture!: Observable<LabTemplates[]>;
  public filteredOrganism!: Observable<LabTemplates[]>;
  public filteredComment!: Observable<LabTemplates[]>;
  public organismControl = new FormControl();

  public keyManager!: FocusKeyManager<FocusDirective>;


  @ViewChildren(FocusDirective) public focusValidators!: QueryList<FocusDirective>;

  private getMicroBiologyReportURl = lisBaseUrl + 'get-microbiologyReportDTO';
  private saveMicroBiologyReportURl = lisBaseUrl + 'save-microbiologyReport';
  private getTemplateUrl = lisBaseUrl + 'search-templates';
  private getAntibioticDtoList = lisBaseUrl + 'get-antibioticList';
  antibioticListFormArray!: FormArray<FormGroup<any>>;


  constructor(private formBuilder: FormBuilder, public dialogRef: MatDialogRef<ResultEntryFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private paginationService: PaginationService,
    public router: Router,
    public fb: FormBuilder,
    public dialog: MatDialog,
    private coreApiService: HttpCoreApiService,
    private changeDetectorRef: ChangeDetectorRef,
    public matSnackBar: MatSnackBar,
    public renderer2: Renderer2) {
    this.createFormGroup();
    if (data) {
      this.sampleItem = this.data.object;
      this.labPatient = this.data.patient;
    }
  }


  /**
  * @description - Keyboard navigation.
  */
  @HostListener('keydown', ['$event'])
  keyDown(keyboardEvent: any) {
    if (keyboardEvent.keyCode === 18) {
      const index: number = this.focusValidators['_results'].findIndex
        ((element: any) => element.element.nativeElement.id === keyboardEvent.srcElement.id);
      const findIndex = index + 1;
      if (findIndex === this.focusValidators['_results'].length) {
        this.setFocusForRequiredField(-1);
      }
      this.setFocusForRequiredField(index);
      keyboardEvent.preventDefault();
    }
  }

  ngOnInit(): void {
    this.loadFormData();
    this.getMicrobiologyReportDetails();

  }

  public loadFormData() {
    this.getSpecimenList();
    this.getGramStainCommentList();
    this.getCultureCommentList();
    this.getOrganismList();
    this.getCommentList();
    this.getAntibioticDto();
  }

  public createFormGroup() {
    this.microbiologyResultForm = this.formBuilder.group({
      specimen: ['', Validators.required],
      title: ['Gram Stain'],
      gramStain: [''],
      culture: [''],
      status: [''],
      comment: [''],
      organisms: this.fb.array([])
    });
  }


  public setOrganismDetails(data: any): void {

    if (!Array.isArray(data)) {
      return;
    }
    this.organisms.clear();
    data.forEach((item) => {
      const organismGroup = this.fb.group({
        microbiologyReportId: [item.microbiologyReportId],
        organism: [item.organism],
        colonyCount: [item.colonyCount],
        antibiotics: this.fb.array(
          item.antibiotics.map((antibiotic: AntibioticDto) =>
            this.fb.group({
              microbiologyReportItemId: [antibiotic.microbiologyReportItemId],
              drugId: [antibiotic.drugId],
              drugName: [antibiotic.drugName],
              isolate: [antibiotic.isolate],
              result: [antibiotic.result],
            })
          )
        ),
        deleted: [item.deleted]
      });

      this.organisms.push(organismGroup);
    });

    this.organisms$.next([...this.organisms.controls]);


  }

  createOrganismGroup(org: any): FormGroup {
    return this.fb.group({
      microbiologyReportId: [org.microbiologyReportId],
      organism: [org.organism],
      colonyCount: [org.colonyCount],
      antibiotics: this.fb.array(org.antibiotics.map((ab: any) => this.createAntibioticGroup(ab))),
      deleted: [org.deleted]
    });
  }

  createAntibioticGroup(antibiotic: AntibioticDto): FormGroup {
    return this.fb.group({
      microbiologyReportItemId: [antibiotic.microbiologyReportItemId],
      drugId: [antibiotic.drugId],
      drugName: [antibiotic.drugName],
      isolate: [antibiotic.isolate],
      result: [antibiotic.result]
    });
  }


  get organisms(): FormArray {
    return this.microbiologyResultForm.get('organisms') as FormArray;
  }

  selectOrganism(row: AbstractControl, index: number): void {
    if (row) {
      this.selectedAntibiotics = row.get('antibiotics') as FormArray;
      this.filteredAntibiotics = this.selectedAntibiotics.controls;
      this.selectedOrganism = row.get('organism')?.value || '';
      this.selectedOrganismIndex = index;
    } else {
      this.selectedAntibiotics = this.fb.array([]);
      this.filteredAntibiotics = [];
      this.selectedOrganism = '';
      this.selectedOrganismIndex = null;
    }
    this.searchControl.setValue(null);
  }

  ngAfterViewInit() {
    this.keyManager = new FocusKeyManager(this.focusValidators).withWrap();
  }

  onSubmit() {
    if (this.microbiologyResultForm.valid) {
      this.setMicrobiologyReportDetails();
      console.log(this.microbiologyReportDto);
      this.update();
    }
    else {
      this.focusInvalidField();
    }
  }

  public update() {
    this.coreApiService.save(this.saveMicroBiologyReportURl, updateUserDetailsWithoutDate(this.microbiologyReportDto), (updatedmicrobiologyDto: MicrobiologyReportDto) => {
      this.formOnSubmit = false;
      this.sampleItem.result = '---'
      this.dialogRef.close(this.sampleItem);
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
      this.formOnSubmit = false;
    });
  }


  setMicrobiologyReportDetails() {
    Object.entries(this.microbiologyResultForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof MicrobiologyReportDto;
      this.microbiologyReportDto[unknownKey] = value as never;
    });
    this.microbiologyReportDto.sampleItemId = this.sampleItem.id
    this.formOnSubmit = true;
  }

  public getMicrobiologyReportDetails() {
    this.loading = true;
    let params: HttpParams = new HttpParams();
    params = params.append('labSampleId', this.sampleItem.id);
    this.coreApiService.getOne(this.getMicroBiologyReportURl, (microbiologyReportDto: MicrobiologyReportDto) => {
      console.log(microbiologyReportDto);
      if (isPresent(microbiologyReportDto)) {
        this.microbiologyReportDto = microbiologyReportDto;
        this.microbiologyResultForm.patchValue(microbiologyReportDto);
        this.setOrganismDetails(this.microbiologyReportDto.organisms);
        this.loading = false;
      } else {
        this.loading = false;
      }
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
      this.loading = false;
    }, params
    )
  }

  /**
* @description - Method to focus invalid field.
*/
  private focusInvalidField() {
    const index = Object.keys(this.microbiologyResultForm.controls).findIndex(key => this.microbiologyResultForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }


  onSelectionChange(event: MatAutocompleteSelectedEvent): void {
    const organism = event.option.value;
    if (isPresent(organism)) {

      const isOrganismAlreadyAdded = this.organisms.controls.some(control => {
        return control.get('organism')?.value === organism && control.get('deleted')?.value === false;
      });

      if (isOrganismAlreadyAdded) {
        showErrorMessage(this.matSnackBar, 'Organism Already present...!')
        return;
      }

      const antibioticsFormArray = this.fb.array(
        this.antibioticsList.map(antibiotic => this.createAntibioticGroup(antibiotic))
      );

      this.organisms.push(this.fb.group({
        microbiologyReportId: [null],
        organism: [organism],
        colonyCount: [''],
        antibiotics: antibioticsFormArray,
        deleted: false
      }));

      this.organismControl.setValue('');

      this.updateTable();
    }


  }

  removeOrganism(row: AbstractControl): void {
    if (row.get('microbiologyReportId')?.value) {
      row.patchValue({ deleted: true });
    } else {
      const index = this.organisms.controls.indexOf(row);
      if (index !== -1) {
        this.organisms.removeAt(index);
        // this.organisms$.next([...this.organisms.controls]);
      }
    }

    this.selectedAntibiotics = this.fb.array([]);
    this.filteredAntibiotics = [];
    this.selectedOrganism = '';
    this.selectedOrganismIndex = null;

    this.updateTable();
  }

  public updateTable() {
    const nonDeletedOrganisms = this.organisms.controls.filter(
      (control) => !(control.value as OrganismDto).deleted
    );
    this.organisms$.next(nonDeletedOrganisms);
  }

  public get specimenControl(): AbstractControl {
    return this.microbiologyResultForm.get('specimen') as AbstractControl;
  }

  public get gramStainControl(): AbstractControl {
    return this.microbiologyResultForm.get('gramStain') as AbstractControl;
  }

  public get cultureControl(): AbstractControl {
    return this.microbiologyResultForm.get('culture') as AbstractControl;
  }
  public get commentControl(): AbstractControl {
    return this.microbiologyResultForm.get('comment') as AbstractControl;
  }



  public getCommentList() {
    let params: HttpParams = new HttpParams();
    params = params.append('type', 5);
    this.coreApiService.getAll(this.getTemplateUrl, (template: LabTemplates[]) => {
      this.commentList = template;
      this.filteredComment = this.filteredInput(this.commentControl, this.commentList);
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    }, params
    )
  }

  public getOrganismList() {
    let params: HttpParams = new HttpParams();
    params = params.append('type', 3);
    this.coreApiService.getAll(this.getTemplateUrl, (template: LabTemplates[]) => {
      this.organismList = template;
      this.filteredOrganism = this.filteredInput(this.organismControl, this.organismList);
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    }, params
    )
  }

  public getSpecimenList() {
    let params: HttpParams = new HttpParams();
    params = params.append('type', 0);
    this.coreApiService.getAll(this.getTemplateUrl, (template: LabTemplates[]) => {
      this.specimenList = template;
      this.filteredSpecimens = this.filteredInput(this.specimenControl, this.specimenList);
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    }, params
    )
  }

  public getGramStainCommentList() {
    let params: HttpParams = new HttpParams();
    params = params.append('type', 1);
    this.coreApiService.getAll(this.getTemplateUrl, (template: LabTemplates[]) => {
      this.gramStainList = template;
      this.filteredGramStains = this.filteredInput(this.gramStainControl, this.gramStainList);
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    }, params
    )
  }

  public getCultureCommentList() {
    let params: HttpParams = new HttpParams();
    params = params.append('type', 2);
    this.coreApiService.getAll(this.getTemplateUrl, (template: LabTemplates[]) => {
      this.cultureList = template;
      this.filteredCulture = this.filteredInput(this.cultureControl, this.cultureList);
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    }, params
    )
  }

  public getAntibioticDto() {
    this.coreApiService.getAll(this.getAntibioticDtoList, (antibioticList: AntibioticDto[]) => {
      this.antibioticsList = antibioticList;
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    }
    )
  }

  private filteredInput(control: AbstractControl | FormControl, list: LabTemplates[]): Observable<LabTemplates[]> {
    return control.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((value: string) => {
        if (value && value.length > 0) {
          const filteredList = this.filterSpecimens(value, list);
          return of(filteredList);
        }
        return of([]);
      })
    );
  }

  private filterSpecimens(value: string, list: LabTemplates[]): LabTemplates[] {
    const filterValue = value.toLowerCase();
    return list.filter(specimen =>
      specimen.name.toLowerCase().includes(filterValue)
    );
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredAntibiotics = this.selectedAntibiotics?.controls.filter((row) =>
      row?.get('drugName')?.value?.toLowerCase().includes(filterValue)
    ) || [];
  }


  /**
* @description - Set focus for required field.
* @param index - Required index to set.
*/
  private setFocusForRequiredField(index: number) {
    for (let surveyIndex = index + 1; surveyIndex < this.focusValidators['_results'].length; surveyIndex++) {
      if ((this.focusValidators['_results'][surveyIndex]['element'].nativeElement.required &&
        !this.focusValidators['_results'][surveyIndex]['element'].nativeElement.disabled) ||
        this.focusValidators['_results'][surveyIndex].inputRef) {
        this.keyManager.setActiveItem(surveyIndex);
        return;
      }
    }
  }
}
