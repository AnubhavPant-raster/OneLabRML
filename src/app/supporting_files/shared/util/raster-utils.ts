import { dotCode, minusKeyCode, numberEndCode, numberStartCode } from './constants';
import { HttpErrorResponse, HttpParams } from "@angular/common/http";
import { AbstractControl, Validators } from "@angular/forms";
import { MatDialogConfig } from "@angular/material/dialog";
import { CustomHttpParameterCodecDirective } from '../directives/custom-http-parameter-codec.directive';
import { MatSnackBar, MatSnackBarRef, TextOnlySnackBar } from '@angular/material/snack-bar';



const minTimeOut = 100;

/**
 * @description - Common method to check null and undefined.
 * @param obj
 * @returns
 */
export const isPresent = (obj: any): boolean => obj !== undefined && obj !== null && obj !== '';



/**
 * @description - Compare the object and check null and undefined and the object length greater then zero.
 * @param obj - Any object
 * @returns - Validated result.
 */
export const isPresentAndHasValue = (obj: any): boolean => isPresent(obj) && obj.length > 0;


/**
 * @description - Is string value.
 * @param stringValue
 */
export const isPresentString = (stringValue: string | null | undefined): boolean => typeof stringValue === 'string' &&
    isPresent(stringValue.trim());



/**
* @description - Is string type.
* @param stringValue
*/
export const isPresentStringType = (stringValue: string): boolean => isPresent(stringValue) && typeof stringValue === 'string';



/**
 * @description - Method return the length of the object entries.
 * @param object - Object to get the entries length.
 * @returns  - Length of the object entries array.
 * @returns - ZERO in case of undefined or null arguments as parameter.
 */
export const objectEntriesLength = (object: any): number => {
    if (isPresent(object)) {
        return Object.entries(object).length;
    } else {
        return 0;
    }
};


/**
 * @description - Error message to show.
 * @param matSnackBar - MatSnackBar object.
 * @param loggerAbsMaster - Error object to be processed.
 * @param isArrayBuffer - Is array buffer
 */
export const showErrorMessage = (matSnackBar: MatSnackBar, error: HttpErrorResponse | any,
    isArrayBuffer?: boolean): MatSnackBarRef<TextOnlySnackBar> => {
    const disMissMsec = 3000;
    return matSnackBar.open(processError(error), 'close', {
        duration: disMissMsec,
        horizontalPosition: 'right', verticalPosition: 'top'
    });
}



export const showMessage = (matSnackBar: MatSnackBar, message: string): MatSnackBarRef<TextOnlySnackBar> => {
    const disMissMsec = 3000;
    return matSnackBar.open(message, 'close', {
        duration: disMissMsec,
        horizontalPosition: 'right', verticalPosition: 'top'
    });

}

/**
 * @description - Service to process error
 * @param error - Passing received error object
 */
export const processError = (error: HttpErrorResponse | any): string => {
    let errMsg = '';
    // if (error instanceof HttpErrorResponse) {
    //   return `${error.message}`;
    // }
    if (error.error instanceof Error) {
        const body = error.json() || '';
        const err = body.error || body.Message || JSON.stringify(body);
        errMsg = `${err}`;
    } else {
        errMsg = error?.error?.message ? error.error.message : error.toString();
    }
    return errMsg;
};


/**
 * @description - Select object comparator.
 * @param selectedObj - First selected object.
 * @param listOfObj - Object that has to compared.
 * @returns
 */
export const objectComparator = (selectedObj: any, listOfObj: any): boolean => selectedObj &&
    listOfObj ? selectedObj.id === listOfObj.id : selectedObj === listOfObj;



/**
 * @description - Select object comparator for doctor referred products.
 * @param selectedObj - First selected object.
 * @param listOfObj - Object that has to compared.
 * @returns
 */
export const objectComparatorForReferredProducts = (selectedObj: any, listOfObj: any): boolean => selectedObj &&
    listOfObj ? selectedObj.productId === listOfObj.productId : selectedObj === listOfObj;



/**
 * @description - Method to set dialog config.
 * @param data - Object passed to popup dialog for manipulation.
 * @param width - Width of dialog.
 * @param ariaLabelledBy - ID of the element that labels the dialog.
 * @param autoFocus - Auto focus in dialog.
 * @param disableClose - Disable close.
 * @param height - Height of the dialog.
 * @param restoreFocus - Restore focus dialog.
 * @param backdropClass - Back drop class.
 */
export const setDialogConfig = (data: any = null, width = '300px', ariaLabelledBy: string | null = null,
    autoFocus = true, disableClose = false, height = 'auto', restoreFocus = true, backdropClass?: string): MatDialogConfig => ({
        width, disableClose, autoFocus, data, ariaLabelledBy, height, restoreFocus, backdropClass
    });



// Construct a httpParam.
export let httpParam = new HttpParams();


/**
 * @description - Set http param.
 * @param key - Key.
 * @param value - Value.
 */
export const setHttpParam = (key: string, value: string) => {
    if (isPresent(value)) {
        httpParam = httpParam.set(key, value);
    } else {
        httpParam.delete(key);
    }
};


// Construct a Map.
export const mapParam = new Map<string, string>();



/**
 * @description - Allow only numbers.
 * @param keyEvent - Event.
 */
export const isNumber = (keyEvent: any) => {
    keyEvent = (keyEvent) ? keyEvent : window.event;
    const charCode = (keyEvent.which) ? keyEvent.which : keyEvent.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57)) {
        return false;
    }
    return true;
};



/**
 * @description - Allow only numbers.
 * @param keyEvent - Event.
 */
export const isNumberWithDot = (keyEvent: any) => {
    keyEvent = (keyEvent) ? keyEvent : window.event;
    const charCode = (keyEvent.which) ? keyEvent.which : keyEvent.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57) && charCode !== 46) {
        return false;
    }
    return true;
};




/**
* @description - Set minimum timeout.
* @param callBack - Call back value.
*/
export const setMinTimeOut = (callBack: any) => {
    customSetTimeOut(minTimeOut, callBack);
};


/**
 * @description - Set minimum timeout.
 * @param timeOut - Time out.
 * @param callBack - Call back value.
 */
export const customSetTimeOut = (timeOut: number, callBack: any) => {
    setTimeout(() => {
        callBack(true);
    }, timeOut);
};


/**
* @description - Not allow zero.
* @param formControlName - Form control name.
*/
export const notAllowZero = (formControlName: AbstractControl) => {
    formControlName.valueChanges.subscribe((value: string) => {
        let convertedToString = String(value);
        if (isPresent(convertedToString) && convertedToString.charAt(0) === '0' &&
            convertedToString.length === 1) {
            convertedToString = convertedToString.slice(1);
            formControlName.setValue(convertedToString);
            return;
        }
    });
};





export const monthAndYearFormats = {
    parse: {
        dateInput: 'MM/YY',
    },
    display: {
        dateInput: 'MM/YY',
        monthYearLabel: 'MMM YYYY',
        dateA11yLabel: 'LL',
        monthYearA11yLabel: 'MMMM YYYY',
    },
};


/**
* @description - Allow negative and positive numbers.
* @param keyEvent - Event.
*/
export const isNumberWithNegative = (keyEvent: any) => {
    keyEvent = (keyEvent) ? keyEvent : window.event;
    const charCode = (keyEvent.which) ? keyEvent.which : keyEvent.keyCode;
    if (charCode > 31 && (charCode < numberStartCode || charCode > numberEndCode) && charCode !== minusKeyCode && charCode !== dotCode) {
        return false;
    }
    return true;
};


/**
 * @description - Method to convert map to http params.
 * @param map
 */
export const mapToHttpParams = (map: Map<string, string>): HttpParams => {
    let params = new HttpParams({ encoder: new CustomHttpParameterCodecDirective() });
    if (map && map.size) {
        map.forEach((value: string, key: string) => {
            params = params.set(key, value);
        });
    }
    return params;
};


/**
 * @description - Convert http params to map object.
 * @param httpParams - Http params.
 * @returns - Map
 */
export const httpParamsToMap = (httpParams: HttpParams): Map<string, string> => {
    const map = new Map<string, string>();
    httpParams.keys().map(key => map.set(key, httpParams.get(key) as string));
    return map;
};


/**
 * @description - Method to construct map filter param.
 * @param - key of the map
 * @param - value of the map
 */
export const setMapFilterParam = (key: string, value: any): Map<string, string> => {
    if (isPresent(value)) {
        mapParam.set(key, value);
    } else {
        mapParam.delete(key);
    }
    return mapParam;
};


/**
 * @description - To apply validators dynamic.
 * @param formField.
 */
export const setRequiredValidatorDynamic = (formField: AbstractControl) => {
    if (!isPresent(formField.value)) {
        formField.setValidators(Validators.required);
        formField.updateValueAndValidity();
    }
};




/**
* @description - Method to get http param.
* @param param - Passing param.
* @param value - Passing input value as param.
*/
export const getHttpParam = (param: string, value: string) => {
    var params = new HttpParams();
    if (isPresent(value)) {
        params = params.set(param, value.toString());
    }
    return params;
};

/**
 * @description - Update user details.
 * @param receivedObject
 * @param isResetCreatedUser
 */
export const updateUserDetailsWithoutDate = (receivedObject: any, isResetCreatedUser?: boolean): any => {
    if (isResetCreatedUser) {
        // receivedObject.createdUser = new Users();
        receivedObject.createdUser = Number(getUser());
    }
    // receivedObject.modifiedUser = new Users();
    receivedObject.modifiedUser = Number(getUser());
    // receivedObject.modifiedBy = getUser();
    receivedObject.branchId = getBranchName();
    receivedObject.organizationId = getOrganizationName();
    return receivedObject;
};


/**
 * @description - Set user details.
 * @param receivedObject
 * @param activeInActiveChange
 */
export const setUserDetailsWithoutDate = (receivedObject: any, activeInActiveChange?: boolean): any => {
    if (!isPresent(receivedObject?.createdUser)) {
        // receivedObject.createdUser = new Users();
        // receivedObject.modifiedUser = new Users();
        receivedObject.createdUser = receivedObject.modifiedUser = Number(getUser());
    }
    receivedObject.active = typeof (activeInActiveChange) === 'boolean' && isPresent(activeInActiveChange) ?
        activeInActiveChange : true;
    receivedObject.branchId = getBranchName();
    receivedObject.organizationId = getOrganizationName();
    return receivedObject;
};


/**
* @description - Get user id from local storage
*/
export const getUser = (): string | null => localStorage.getItem('loggedInUser');

export const getUserName = (): string | null => localStorage.getItem('username');


export const getDisplayName = (): string | null => localStorage.getItem('displayName');

export const getDepartment = (): string | null => localStorage.getItem('department');
/**
 * @description - Get application id from local storage
 */
export const getApplicationName = (): string | null => localStorage.getItem('lisApplication');


/**
 * @description - Get branch id from local storage
 */
export const getBranchName = (): string | null => localStorage.getItem('branchId');


/**
 * @description - Get organization id from local storage
 */
export const getOrganizationName = (): string | null => localStorage.getItem('organizationId');


/**
 * @description - Common method to check null and undefined.
 * @param obj
 * @returns
 */
export const isPresentObject = (obj: any): boolean => obj !== undefined && obj !== null;


export const isRolePresent = (role: string): boolean => {
    const roles = localStorage.getItem('state');
    if (!roles) {
        return false;
    }
    const rolesArray = JSON.parse(roles);

    if (Array.isArray(rolesArray)) {
        return rolesArray.includes(role);
    }
    return false;
};


