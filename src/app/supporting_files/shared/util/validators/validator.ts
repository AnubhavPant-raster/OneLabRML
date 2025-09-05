/**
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
import { AbstractControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { isPresent, isPresentString } from '../../util/raster-utils';


/**
 * @description - validates passes only alphabets(a-z,A-Z) and space.
 * @param control
 * @returns valid or invalid status.
 */
export const stringWithSpace: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return /^[A-Za-z ]+$/.test(value) ? null : { stringWithSpace: true };
};

/**
 * @description - validates passes only alphabets(a-z,A-Z), numbers(0-9), hyphen(-) and space.
 * Other characters match will leads to invalid state of the form controller.
 * @param control - form control
 */
export const alphaNumericHyphenOnly: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  if (typeof value === 'object') {
    return null;
  }
  return /^[a-zA-Z0-9-]*$/.test(value) ? null : { alphaNumericHyphenOnly: true };
};

/**
 * @description - validates passes only alphabets(a-z,A-Z), numbers(0-9), hyphen(-) and space.
 * Other characters match will leads to invalid state of the form controller.
 * @param control - form control
 */
export const alphaNumericHyphenSpaceOnly: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return /^[a-zA-Z0-9-\s]*$/.test(value) ? null : { alphaNumericHyphenSpaceOnly: true };
};

/**
 * @description - validates passes only aphabets(a-z,A-Z), numbers(0-9).
 * Other characters match will leads to invalid state of the form controller.
 * @param control - form control
 */
export const alphaNumericOnly: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control)) || typeof control.value === 'object') {
    return null;
  }
  const { value } = control;
  return /^[\sa-zA-Z0-9]+$/.test(value) ? null : { alphaNumericOnly: true };
};

/**
 * @description - validates space.
 * @param control - form control
 */
export const noWhiteSpaceValidator: ValidatorFn = (control: AbstractControl) => {
  if (control.value != null && control.value !== '') {
    const isWhitespace = (control.value).trim().length === 0;
    const isValid = !isWhitespace;
    return isValid ? null : { whitespace: true };
  }
  return null;
};

/**
 * @description - validates passes only aphabets(a-z,A-Z), numbers(0-9), special characters(@).
 * Other characters match will leads to invalid state of the form controller.
 * @param control - form control
 */
export const stringWithSpaceAndSpecialCharacters: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return /^[A-Za-z@0-9% ]+$/.test(value) ? null : { stringWithSpaceAndSpecialCharacters: true };
};

/**
 * @description - Validates passes only numbers(0-9).
 * @param control - form control.
 */
export const numeric: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return /^[0-9]+$/.test(value) ? null : { numeric: true };
};

/**
 * @description - Validates white space at beginning.
 * @param control - form control.
 */
export const noWhiteSpaceAtBeginning: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return isPresentString(value) ? null : { noWhiteSpaceAtBeginning: true };
};

/**
 * @description - Validates as email format
 * @param control - form control.
 */
export const emailValidator: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/.test(value) ? null : { emailValidator: true };
};

/**
 * @description - Validates as decimal format
 * @param control - form control.
 */
export const decimalNumber: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return /^\d+(\.\d{1,2})?$/.test(value) ? null : { decimalNumber: true };
};

/**
 * @description - Validates at beginning special characters not allowed.
 * @param control - form control.
 */
export const beginSpecialCharactersNotAllowed: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return /^[a-zA-Z]/.test(value) ? null : { beginSpecialCharactersNotAllowed: true };
};

/**
 * @description - Validates passes only numbers(0-9).
 * @param control - form control.
 */
export const numericStar: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return /^[0-9,*]+$/.test(value) ? null : { numericStar: true };
};

/**
 * @description - Validates as password(at least 8 characters,at least 1 numeric character,at least 1 lowercase letter,
 * at least 1 uppercase letter, at least 1 special character) format.
 * @param control - form control.
 */
export const passwordValidatior: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[^\w\s]).{6,}$/.test(value) ? null : { passwordValidatior: true };
};

/**
 * @description - Validates as positive decimal format
 * @param control - form control.
 */
export const decimalNumberRegexValidator: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return /^\d+(\.?\d{1,3})?$/.test(value) ? null : { decimalNumberRegexValidator: true };
};

/**
 * @description - Validates as positive and negative decimal format
 * @param control - form control.
 */
export const decimalNumberWithNegativeRegexValidator: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return /^-?\d{0,30}\.?\d{1,3}$/g.test(value) ? null : { decimalNumberWithNegativeRegexValidator: true };
};

/**
 * @description - validates passes only aphabets(a-z,A-Z), numbers(0-9), special characters(@).
 * Other characters match will leads to invalid state of the form controller.
 * @param control - form control
 */
export const stringForName: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return /^[A-Za-z. ]+$/.test(value) ? null : { stringForName: true };
};

/**
 * @description - Validates dot at beginning.
 * @param control - form control.
 */
export const noDotAtBeginning: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return /^[^.]+(.)*$/.test(value) ? null : { noDotAtBeginning: true };
};

/**
 * @description - Validates passes only numbers(-(0-9)).
 * @param control - form control.
 */
export const numericWithMinus: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return /^\-*\d+/.test(value) ? null : { numericWithMinus: true };
};

/**
 * @description - Validates phone number.
 * @param control - Form control
 */
export const phoneNumberValidator: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return /^[0-9+-\d{0,1}\,]+$/.test(value) ? null : { phoneNumberValidator: true };
};

/**
 * @description - Set required if input value is zero.
 * @param control - Form control
 */
export const notAllowZero: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  if (!+control.value) {
    return { required: true };
  }
  return null;
};

/**
 * @description - Remove spaces in form control.
 * @param control - Form control
 */
export const removeSpaces: ValidatorFn = (control: AbstractControl) => {
  if (control.value) {
    const removedSpaces = String(control.value).split(' ').join('');
    if (control.value !== removedSpaces) {
      control.setValue(removedSpaces);
    }
  }
  return null;
};


/**
 * @description - validates passes only aphabets(a-z,A-Z), special characters.
 * Other characters match will leads to invalid state of the form controller.
 * @param control - form control
 */
export const stringWithSpaceAndSpecialCharactersAlone: ValidatorFn = (control: AbstractControl) => {
  if (isPresent(Validators.required(control))) {
    return null;
  }
  const { value } = control;
  return /^[A-Za-z() ]+$/.test(value) ? null : { stringWithSpaceAndSpecialCharactersAlone: true };
};
