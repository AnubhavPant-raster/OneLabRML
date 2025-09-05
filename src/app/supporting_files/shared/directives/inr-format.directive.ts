import { Directive, ElementRef, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appInrFormat]'
})
export class InrFormatDirective {

  constructor(private ngControl: NgControl) { }

  @HostListener('input', ['$event.target.value'])
  onInput(value: string) {

    const sanitizedValue = value.replace(/[^0-9.]/g, ''); 

    const parts = sanitizedValue.split('.');
    if (parts.length > 2) {
      this.updateValue(value.slice(0, value.length - 1));
      return;
    }

    const numericValue = parseFloat(sanitizedValue);
    if (!isNaN(numericValue)) {
      const formattedValue = this.formatIndianCurrency(sanitizedValue);
      this.updateValue(formattedValue); 
    }
  }

  private formatIndianCurrency(value: string): string {
    if (!value) return '';

    const [integerPart, decimalPart] = value.split('.'); 

    
    const formattedInteger = parseInt(integerPart, 10).toLocaleString('en-IN');


    return decimalPart !== undefined
      ? `${formattedInteger}.${decimalPart}`
      : formattedInteger;
  }

  private updateValue(value: string) {
    if (this.ngControl.control) {
      this.ngControl.control.setValue(value, { emitEvent: false });
    }
  }
}
