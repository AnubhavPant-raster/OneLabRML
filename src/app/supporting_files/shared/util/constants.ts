import { environment } from '../../../../environments/environment';
export const baseUrl = `${environment.baseUrl}`;
export const defaultPageSize = 25;
export const lisBaseUrl = baseUrl + 'api/';
export const numberStartCode = 48;
export const numberEndCode = 57;
export const minusKeyCode = 45;
export const dotCode = 46;
export const DD_MM_YYYY_HH_MM_SS = 'DD-MM-YYYY HH:mm:ss';
export const refreshUrl = '/worklist/empty-data';
export const trueValue = true;
export const enterKeyCode = 13;
export const tabKeyCode = 9;
export const lowerCaseAlphabetsStartLimit = 65;
export const lowerCaseAlphabetsEndLimit = 90;
export const upperCaseAlphabetsStartLimit = 97;
export const upperCaseAlphabetsEndLimit = 122;
export const downKeyCode = 40;
export const upKeyCode = 38;
export const backSpaceKeyCode = 8;
export const zero = 0;
export const sixtyThousand = 60000;
export const twoThousand = 2000;
export const altKeyCode = 18;
export const twoLakhs = 200000;
export const three = 3;
export const five = 5;
export const ten = 10;
export const seventy = 70;
export const eighty = 80;
export const hundred = 100;
export const thousand = 1000;
export const ninetyNineThousandNineHundredNinetyNine = 99999;
export const nineLakhNinetyNineThousandNineHundredNinetyNine = 999999;
export const minimumCharForSearch = 2;
export const minimumOneCharSearch = 1;
export const seven = 7;
export const thirtyOne = 31;
export const threeSixtySix = 366;
export const twoFiftyFive = 255;


export const validationIntConstants: { [key: string]: number } = {

    /**
     * Common Minimum length
     */
    minLength1: 1,
    minLength2: 2,
    minLength3: 3,
    minLength4: 4,
    minLength6: 6,
    minLength10: 10,
    minLength11: 11,
    minLength12: 12,
    minLength13: 13,
    minLength14: 14,
    minLength15: 15,
 
    /**
     * Common Maximum length
     */
     stringTaxNameMinLength: 2,
     stringTaxNameMaxLength: 5,
     stringTaxPercentageMinLength: 1,
     stringTaxPercentageMaxLength: 3,
     /**
      *  Unit master
      */
     stringUnitNameMaxLength: 5,
 
    /**
     * Common Maximum length
     */
    maxLength2: 2,
    maxLength3: 3,
    maxLength4: 4,
    maxLength5: 5,
    maxLength6: 6,
    maxLength7: 7,
    maxLength8: 8,
    maxLength10: 10,
    maxLength11: 11,
    maxLength12: 12,
    maxLength13: 13,
    maxLength14: 14,
    maxLength15: 15,
    maxLength16: 16,
    maxLength18: 18,
    maxLength20: 20,
    maxLength25: 25,
    maxLength30: 30,
    maxLength40: 40,
    maxLength50: 50,
    maxLength70: seventy,
    maxLength100: 100,
    maxLength255: 255,
    maxLength256: 256
  };