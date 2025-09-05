import { AfterViewInit, ChangeDetectorRef, Component, HostBinding, HostListener, Inject, OnInit, Renderer2, ViewEncapsulation } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { AddressHelper } from 'src/app/supporting_files/shared/models/address-helper';
import { Doctor } from 'src/app/supporting_files/shared/models/doctor';
import { AbstractMastersDirective } from '../../base/abstract-masters.directive';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { Router } from '@angular/router';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { MyErrorStateMatcher } from '../../base/error-state-matcher';
import { setUserDetailsWithoutDate, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';

@Component({
  selector: 'app-add-doctors',
  templateUrl: './add-doctors.component.html',
  styleUrls: ['./add-doctors.component.scss'],
})
export class AddDoctorsComponent extends AbstractMastersDirective implements OnInit, AfterViewInit {

  @HostBinding('class.full-height') fullHeight = true;

  public showLoader = false;
  public doctorForm!: FormGroup;
  public showHideIcons = false;
  public croppedImage!: string;
  public addressHelperList: AddressHelper[] = [];
  public doctor = new Doctor();
  public formOnSubmit = false;
  public matcher = new MyErrorStateMatcher();

  public doctorUpdateUrl = lisBaseUrl + 'updatedoctor';
  public doctorSaveUrl = lisBaseUrl + 'add-doctor'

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


  constructor(private formBuilder: FormBuilder, public dialogRef: MatDialogRef<AddDoctorsComponent>,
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
    this.doctor = this.data.object;
    this.doctorForm.patchValue(this.doctor);
  }

  ngOnInit(): void {
    this.changeDetectorRef.detectChanges();
  }

  onSubmit() {
    if (this.doctorForm.valid) {
      this.setDoctorDetails();
      if (this.doctor?.id) {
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

  public setDoctorDetails() {
    Object.entries(this.doctorForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof Doctor;
      this.doctor[unknownKey] = value as never;
    });
  }


  /**
* @description - Invoke update container.
*/
  private update() {
    this.coreApiService.update(this.doctorUpdateUrl, updateUserDetailsWithoutDate(this.doctor), (updatedDoctor: Doctor) => {
      this.formOnSubmit = false;
      this.dialogRef.close(updatedDoctor);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
  * @description - Invoke adding device.
  */
  private save() {
    this.coreApiService.save(this.doctorSaveUrl, setUserDetailsWithoutDate(JSON.parse(JSON.stringify(this.doctor))), (addedDoctor: Doctor) => {
      this.formOnSubmit = false;
      this.dialogRef.close(addedDoctor);
    }, (error) => {
      this.formOnSubmit = false;
      this.changeDetectorRef.markForCheck(); // DOM change detection not working so added
      showErrorMessage(this.matSnackBar, error);
    });
  }


  public createFormGroup() {
    this.doctorForm = this.formBuilder.group({
      name: ['', [Validators.required]],
      suffix: ['', [Validators.required]],
      speciality: ['', [Validators.required]],
      active: [true],
      code: [''],
      mobile1: [''],
      email: [''],
      fax: [''],
      photo: [null],
      firstName: [''],
      address1: [''],
      address2: [''],
      address3: [''],
      city: [''],
      phone: [''],
      pincode: [''],
      clinicName: [''],
    });
  }
  public activeInactiveClick(event?: MatSlideToggleChange) {
  }

  public openWebCamDialog(): void {

  }
  public onFileChange(fileToUploadEvent: any) {
  }
  public removePhotoCropped(): void {
  }

  public objectComparator(selectedObj: any, listOfObj: any): boolean {
    return selectedObj && listOfObj ? selectedObj.id === listOfObj.id : selectedObj === listOfObj;
  }

  /**
 * @description - Method to focus invalid field.
 */
  private focusInvalidField() {

    const index = Object.keys(this.doctorForm.controls).findIndex(key => this.doctorForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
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
