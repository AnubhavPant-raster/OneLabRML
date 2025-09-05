import { ChangeDetectorRef, Component, HostListener, Inject, OnInit, QueryList, ViewChildren } from '@angular/core';
import { MatAutocompleteTrigger } from '@angular/material/autocomplete';
import { MyErrorStateMatcher } from '../../base/error-state-matcher';
import { BillSequence } from 'src/app/supporting_files/shared/models/bill-sequence';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable, Subject } from 'rxjs';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { AbstractMastersDirective } from '../../base/abstract-masters.directive';
import { setUserDetailsWithoutDate, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { BillTypePrefix } from 'src/app/supporting_files/shared/enums/bill-type-prefix.enum';
import { LabDepartment } from 'src/app/supporting_files/shared/models/labDepartment';

@Component({
  selector: 'app-add-bill-sequence',
  templateUrl: './add-bill-sequence.component.html',
  styleUrls: ['./add-bill-sequence.component.scss']
})
export class AddBillSequenceComponent extends AbstractMastersDirective implements OnInit {

  // Essential Objects
  @ViewChildren(MatAutocompleteTrigger) autocompleteTriggers!: QueryList<MatAutocompleteTrigger>;
  public billTypePrefixValues = Object.values(BillTypePrefix);
  public billSequenceForm!: FormGroup;
  public matcher = new MyErrorStateMatcher();
  public billSequence = new BillSequence();
  public formOnSubmit = false;

  // Bill Sequence Url
  public billSequenceSaveUrl = lisBaseUrl + 'add-billSequence';
  public billSequenceUpdateUrl = lisBaseUrl + 'update-billSequence';
  public departmentUrl = lisBaseUrl + 'get-departments';

  public filteredDepartment$!: Observable<LabDepartment[]>;
  public nextPageDepartment$ = new Subject<void>();


  constructor(private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<AddBillSequenceComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    private changeDetectorRef: ChangeDetectorRef,) {

    super(coreApiService, paginationService, matSnackBar);
    this.createFormgroup();
    this.setValidation(this.department);
    // this.billSequence = this.data.object;
    // this.billSequenceForm.patchValue(this.billSequence);
    // if (this.billSequence.id) {
    //   this.department.disable();
    // }
  }


  /**
   * @description - Method to set dialog data to form dialog.
   */
  public billSequenceSetForm(): void {
    const billSequence = this.data.object as BillSequence;
    if (billSequence?.id) {
      this.billSequence = billSequence;
      this.billSequenceForm.patchValue(this.billSequence);
      this.billTypePrefix.disable();
    }
    this.locationBasedPrefixChange(this.billSequence.locationBasedPrefix ? true : false);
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
      } else {
        this.setFocusForRequiredField(index);
      }

      this.autocompleteTriggers.forEach(trigger => trigger.closePanel());

      keyboardEvent.preventDefault();
    }
  }

  ngOnInit(): void {
    this.billSequenceSetForm();
    this.filteredDepartment$ = this.loadEntities(this.department, this.nextPageDepartment$, this.departmentUrl);

  }


  onScroll() {
    this.nextPageDepartment$.next();
  }

  public createFormgroup() {
    this.billSequenceForm = this.formBuilder.group({
      billTypePrefix: [null, [Validators.required]],
      billPrefix: [null],
      locationBasedPrefix: [{ value: true }],
      locationId: [],
      locationPrefix: [null, Validators.required],
      yearPrefix: [null],
      width: [null, Validators.required],
      currentValue: [null, Validators.required],
      // resetDate: [null],
      // resetYearValue: [null],
      active: [true],
    });
  }

  public submitCompanyDetails() {
    if (this.billSequenceForm.valid) {
      this.setBillSequenceDetails();
      if (this.billSequence?.id) {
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
  * @description - Method to reset control and validation accordingly during valuechange.
  * @param  isLocationBasedPrefix
  */
  public locationBasedPrefixChange(isLocationBasedPrefix: boolean) {
    console.log(isLocationBasedPrefix);
    if (this.department && this.locationPrefix) {
      if (isLocationBasedPrefix) {
        this.department.setValidators(Validators.required);
        this.locationPrefix.setValidators(Validators.required);
      } else {
        this.department.clearValidators();
        this.locationPrefix.clearValidators();
        this.department.reset();
        this.locationPrefix.reset();
      }
      this.department.updateValueAndValidity();
      this.locationPrefix.updateValueAndValidity();
    }
  }


  private setBillSequenceDetails() {
    Object.entries(this.billSequenceForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof BillSequence;
      this.billSequence[unknownKey] = value as never;
    });
    // this.billSequence.name = String(this.companyName.value).trim();
    this.formOnSubmit = true;
  }

  /**
* @description - Invoke update material.
*/
  private update() {
    this.coreApiService.update(this.billSequenceUpdateUrl, updateUserDetailsWithoutDate(this.billSequence), (updatedBillSequence: BillSequence) => {
      this.formOnSubmit = false;
      this.showMessages(this.matSnackBar, 'Bill Sequence Updated Successfully');
      this.dialogRef.close(updatedBillSequence);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }




  /**
  * @description - Invoke adding device.
  */
  private save() {
    this.coreApiService.save(this.billSequenceSaveUrl, setUserDetailsWithoutDate(this.billSequence), (addedBillSequence: BillSequence) => {
      this.formOnSubmit = false;
      this.showMessages(this.matSnackBar, 'Bill Sequence Added Successfully');
      this.dialogRef.close(addedBillSequence);
    }, (error) => {
      this.formOnSubmit = false;
      this.changeDetectorRef.markForCheck();
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
  * @description - Method to focus invalid field.
  */
  private focusInvalidField() {
    const index = Object.keys(this.billSequenceForm.controls).findIndex(key => this.billSequenceForm.get(key)?.invalid);
    console.log(index);
    console.log(this.billSequenceForm.invalid)
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }

  public get department(): AbstractControl {
    return this.billSequenceForm.get('locationId') as AbstractControl;
  }

  public get locationBasedPrefix(): AbstractControl {
    return this.billSequenceForm.get('locationBasedPrefix') as AbstractControl;
  }

  public get billTypePrefix(): AbstractControl {
    return this.billSequenceForm.get('billTypePrefix') as AbstractControl;
  }


  public get locationPrefix(): AbstractControl {
    return this.billSequenceForm.get('locationPrefix') as AbstractControl;
  }

  public displayDeparmentFn(deparment: LabDepartment): string {
    return deparment ? deparment.name : '';
  }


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
