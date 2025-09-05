import { AfterViewInit, ChangeDetectorRef, Component, HostBinding, HostListener, Inject, OnInit, Renderer2 } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AbstractMastersDirective } from '../../base/abstract-masters.directive';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { Router } from '@angular/router';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LabTest } from 'src/app/supporting_files/shared/models/labTest';
import { LabTestMethodology } from 'src/app/supporting_files/shared/models/labTestMethodology';
import { LabTestReferenceRange } from 'src/app/supporting_files/shared/models/labTestReferenceRange';
import { setUserDetailsWithoutDate, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { MyErrorStateMatcher } from '../../base/error-state-matcher';
import { genderList } from 'src/app/supporting_files/shared/util/common-list';

@Component({
  selector: 'app-add-reference-ranges',
  templateUrl: './add-reference-ranges.component.html',
  styleUrls: ['./add-reference-ranges.component.scss']
})
export class AddReferenceRangesComponent extends AbstractMastersDirective implements OnInit, AfterViewInit {

  @HostBinding('class.full-height') fullHeight = true;
  public referenceRangesForm!: FormGroup;
  public formOnSubmit = false;

  public labTest = new LabTest();
  public labTestMethodology = new LabTestMethodology();
  public labTestReferenceRange = new LabTestReferenceRange();
  public matcher = new MyErrorStateMatcher();


  public testReferenceRangeUpdateUrl = lisBaseUrl + 'updatetestreferencerange';
  public testReferenceRangeSaveUrl = lisBaseUrl + 'add-testreferencerange'

  public restrictToTypesList = [
    { key: 0, value: 'For ALL' },
    { key: 1, value: 'Gender' },
    { key: 2, value: 'Age' },
    { key: 3, value: 'Gender & Age' }
  ]

  public ageTypesList = [
    { key: 0, value: 'YEARS' },
    { key: 1, value: 'MONTHS' },
    { key: 2, value: 'DAYS' }
  ]

  public genderList = genderList;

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
      } else {
        this.setFocusForRequiredField(index);
      }

      keyboardEvent.preventDefault();
    }
  }

  constructor(private formBuilder: FormBuilder, public dialogRef: MatDialogRef<AddReferenceRangesComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private paginationService: PaginationService,
    public router: Router,
    public dialog: MatDialog,
    private coreApiService: HttpCoreApiService,
    private changeDetectorRef: ChangeDetectorRef,
    public matSnackBar: MatSnackBar,
    public renderer2: Renderer2) {
    super(coreApiService, paginationService, matSnackBar, dialog);
    this.createFormGroup();

    if (data) {
      if (data?.isUpdate) {
        this.labTestReferenceRange = data.labTestReferenceRange;
        this.labTest = this.labTestReferenceRange.test;
        console.log(this.labTestReferenceRange);
        this.referenceRangesForm.patchValue(this.labTestReferenceRange);
        this.loadInitialDisables(this.labTestReferenceRange.restrictTo);
      } else {
        this.labTest = this.data.labTest;
        this.labTestMethodology = this.data.labTestMethodology;
        this.referenceRangesForm.patchValue({
          restrictTo: this.data.labTestMethodology.restrictTo
        });
        this.loadInitialDisables(this.labTestMethodology.restrictTo);
      }
    }


  }
  public loadInitialDisables(data: any) {
    const validatedata = data;
    if (validatedata == 0) {
      this.restrictTo?.disable();
      this.gender?.disable();
      this.ageFrom?.disable();
      this.ageTo?.disable();
      this.fromAgeType?.disable();
      this.toAgeType?.disable();
    } else if (validatedata == 1) {
      this.restrictTo?.disable();
      this.ageFrom?.disable();
      this.ageTo?.disable();
      this.fromAgeType?.disable();
      this.toAgeType?.disable();
    } else if (validatedata == 2) {
      this.restrictTo?.disable();
      this.gender?.disable();
    } else if (validatedata == 3) {
      this.restrictTo?.disable();
    }

  }

  public createFormGroup() {
    this.referenceRangesForm = this.formBuilder.group({
      restrictTo: [null],
      gender: ['', [Validators.required]],
      ageFrom: [null, [Validators.required]],
      fromAgeType: [null, [Validators.required]],
      ageTo: [null, [Validators.required]],
      toAgeType: [null, [Validators.required]],
      resultMask: ['#.0', [Validators.required]],
      normalMinimumValue: [null, [Validators.required]],
      normalMaximumValue: [null, [Validators.required]],
      criticalMinimumValue: [null, [Validators.required]],
      criticalMaximumValue: [null, [Validators.required]]
    })
    this.referenceRangesForm.setValidators([
      this.ValidateReferenceRange.bind(this),
      this.ageRangeValidator.bind(this)
    ]);
    this.referenceRangesForm.updateValueAndValidity();
  }


  ngOnInit(): void {

  }

  ngAfterViewInit() {
    this.changeDetectorRef.detectChanges();
    super.ngAfterViewInit();
  }



  onSubmit() {
    if (this.referenceRangesForm.valid) {
      this.setReferencerangeDetails();
      if (this.labTestReferenceRange?.id) {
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


  /**
* @description - Invoke update container.
*/
  private update() {
    this.coreApiService.update(this.testReferenceRangeUpdateUrl, updateUserDetailsWithoutDate(this.labTestReferenceRange), (updatedLabtestReferenceRange: LabTestReferenceRange) => {
      this.formOnSubmit = false;
      this.dialogRef.close(updatedLabtestReferenceRange);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
  * @description - Invoke adding device.
  */
  private save() {
    this.coreApiService.save(this.testReferenceRangeSaveUrl, setUserDetailsWithoutDate(this.labTestReferenceRange), (addLabtestReferencerange: LabTestReferenceRange) => {
      this.formOnSubmit = false;
      this.dialogRef.close(addLabtestReferencerange);
    }, (error) => {
      this.formOnSubmit = false;
      this.changeDetectorRef.markForCheck(); // DOM change detection not working so added
      showErrorMessage(this.matSnackBar, error);
    });
  }

  private setReferencerangeDetails() {

    Object.entries(this.referenceRangesForm.getRawValue()).forEach(([key, value]) => {
      const unknownKey = key as keyof LabTestReferenceRange;
      this.labTestReferenceRange[unknownKey] = value as never;
    });

    if (!this.data.isUpdate) {
      this.labTestReferenceRange.department = this.labTest.department;
      this.labTestReferenceRange.test = this.labTest;
      this.labTestReferenceRange.methodology = this.labTestMethodology.methodology;
      this.labTestReferenceRange.restrictTo = this.labTestMethodology.restrictTo;
      this.labTestReferenceRange.equipment = this.labTestMethodology.equipment;
    }

  }


  /**
 * @description - Method to focus invalid field.
 */
  private focusInvalidField() {
    const index = Object.keys(this.referenceRangesForm.controls).findIndex(key => this.referenceRangesForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }

  }

  public ageRangeValidator(): ValidationErrors | null {
    const fromAgeControl = this.ageFrom;
    const fromAgeTypeControl = this.fromAgeType;
    const toAgeControl = this.ageTo;
    const toAgeTypeControl = this.toAgeType;

    if (fromAgeControl.disabled || fromAgeTypeControl.disabled || toAgeControl.disabled || toAgeTypeControl.disabled) {
      return null;
    }

    const fromAge = fromAgeControl.value;
    const fromAgeType = fromAgeTypeControl.value;
    const toAge = toAgeControl.value;
    const toAgeType = toAgeTypeControl.value;

    if (fromAge != null && toAge != null && fromAgeType != null && toAgeType != null) {
      if (fromAgeType !== toAgeType) {
        toAgeControl.setErrors({ invalidValue: true });
        toAgeTypeControl.setErrors({ invalidValue: true });
        return { invalidRange: true };
      }

      else if (fromAge >= toAge) {
        toAgeControl.setErrors({ invalidValue: true });
        toAgeTypeControl.setErrors({ invalidValue: true });
        return { invalidRange: true };
      }

      else {
        toAgeControl.setErrors(null);
        toAgeTypeControl.setErrors(null);
      }
    }

    return null;
  }

  public ValidateReferenceRange(): ValidationErrors | null {

    if (
      this.normalMin.disabled ||
      this.normalMax.disabled ||
      this.criticalMin.disabled ||
      this.criticalMax.disabled
    ) {
      return null;
    }

    const normalMinValue = this.normalMin.value;
    const normalMaxValue = this.normalMax.value;
    const criticalMinValue = this.criticalMin.value;
    const criticalMaxValue = this.criticalMax.value;

    let hasError = false;
    if (criticalMinValue >= normalMinValue) {
      this.criticalMin.setErrors({ invalidValue: true });
      hasError = true;
    } else {
      this.criticalMin.setErrors(null);
    }

    if (normalMinValue >= normalMaxValue) {
      this.normalMax.setErrors({ invalidValue: true });
      hasError = true;
    } else {
      this.normalMax.setErrors(null);
    }

    if (normalMaxValue >= criticalMaxValue) {
      this.criticalMax.setErrors({ invalidValue: true });
      hasError = true;
    } else {
      this.criticalMax.setErrors(null);
    }

    this.referenceRangesForm.setErrors(hasError ? { invalidRange: true } : null);

    return hasError ? { invalidRange: true } : null;
  }


  public get restrictTo(): AbstractControl {
    return this.referenceRangesForm.get('restrictTo') as AbstractControl;
  }

  public get gender(): AbstractControl {
    return this.referenceRangesForm.get('gender') as AbstractControl;
  }

  public get ageFrom(): AbstractControl {
    return this.referenceRangesForm.get('ageFrom') as AbstractControl;
  }

  public get ageTo(): AbstractControl {
    return this.referenceRangesForm.get('ageTo') as AbstractControl;
  }

  public get fromAgeType(): AbstractControl {
    return this.referenceRangesForm.get('fromAgeType') as AbstractControl;
  }

  public get toAgeType(): AbstractControl {
    return this.referenceRangesForm.get('toAgeType') as AbstractControl;
  }
  public get normalMin(): AbstractControl {
    return this.referenceRangesForm.get('normalMinimumValue') as AbstractControl;
  }
  public get normalMax(): AbstractControl {
    return this.referenceRangesForm.get('normalMaximumValue') as AbstractControl;
  }
  public get criticalMin(): AbstractControl {
    return this.referenceRangesForm.get('criticalMinimumValue') as AbstractControl;
  }
  public get criticalMax(): AbstractControl {
    return this.referenceRangesForm.get('criticalMaximumValue') as AbstractControl;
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

