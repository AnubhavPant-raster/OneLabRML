/*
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
import { Directive, ElementRef, HostListener, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';
import { NgScrollbar } from 'ngx-scrollbar';
import { isPresentAndHasValue } from '../util/raster-utils';

@Directive({
  selector: '[lisRowHighlight]'
})
export class RowHighlightDirective implements OnChanges {

  @Input() paginationTriggered: any;
  @Input() scrollBar!: NgScrollbar;

  constructor(private elementRef: ElementRef, private renderer: Renderer2) { }
  /**
   * @description - Row highlighted when clicked.
   * @param pointerEvent - Pointer Event
   */
  @HostListener('click', ['$event'])
  onClick(pointerEvent: PointerEvent) {
    var htmlCollecions = Array.prototype.slice.call(this.elementRef.nativeElement.parentElement.children);
    htmlCollecions?.forEach((elementRef: any) => {
      this.renderer.removeClass(elementRef, 'active-record');
    });

    this.renderer.addClass(this.elementRef.nativeElement, 'active-record');
    this.elementRef.nativeElement.focus();
  }

  /**
   * @description - Row highlighted when up arrow or down arrow clicked.
   * @param keyBoardEvent - Keyboard Event
   */
  @HostListener('document:keydown', ['$event'])
  onKeyPress(keyBoardEvent: KeyboardEvent) {

    if (keyBoardEvent.keyCode === 40 || keyBoardEvent.keyCode === 38) {
      this.removeFocusOnRow();
      for (let index = 0; index < this.elementRef.nativeElement.parentElement.children.length; index++) {
        if (this.elementRef.nativeElement.parentElement.children[index] === document.activeElement) {
          if (this.elementRef.nativeElement.parentElement.children.length === index + 1 && keyBoardEvent.keyCode === 40) {
            this.scrollBar?.scrollTo({ top: 0 });
            this.elementRef.nativeElement.parentElement.children[0].focus();
            this.renderer.addClass(this.elementRef.nativeElement.parentElement.children[0], 'active-record');
          } else if (index === 0 && keyBoardEvent.keyCode === 38) {
            this.scrollBar?.scrollTo({ bottom: 0 });
            this.elementRef.nativeElement.parentElement.children[this.elementRef.nativeElement.parentElement.children.length - 1].focus();
            this.renderer.addClass(this.elementRef.nativeElement.parentElement.children[this.elementRef.nativeElement.parentElement.children.length - 1],
              'active-record');
          } else {
            if (keyBoardEvent.keyCode === 40) {
              this.elementRef.nativeElement.parentElement.children[index + 1].focus();
              this.renderer.addClass(this.elementRef.nativeElement.parentElement.children[index + 1], 'active-record');
              this.scrollBar?.scrollToElement(this.elementRef.nativeElement.parentElement.children[index + 1]);
            } else if (keyBoardEvent.keyCode === 38) {
              console.log(this.elementRef);
              this.elementRef.nativeElement.parentElement.children[index - 1].focus();
              this.renderer.addClass(this.elementRef.nativeElement.parentElement.children[index - 1], 'active-record');
              var boundedRow = this.elementRef.nativeElement.parentElement.children[index - 1].getBoundingClientRect();
              var boundedNgScroll = this.scrollBar?.nativeElement.getBoundingClientRect();
              if ((boundedNgScroll.bottom - boundedRow.bottom) < boundedRow.height) {
                this.scrollBar?.scrollToElement(this.elementRef.nativeElement.parentElement.children[index - 1]);
              }
            }
          }
          return;
        }
      }
    }
  }

  /**
   * @description - Method to remove focus on row if focused.
   */
  public removeFocusOnRow() {
    var htmlCollecions = Array.prototype.slice.call(this.elementRef.nativeElement.parentElement.children);
    htmlCollecions.forEach((elementRef: ElementRef) => {
      this.renderer.removeClass(elementRef, 'active-record');
    });
  }

  /**
   * @description - To set focus initially to first row in the table.
   * @param changes
   */
  ngOnChanges(changes: any): void {
    if (changes.paginationTriggered.currentValue) {
      if (isPresentAndHasValue(changes.paginationTriggered.currentValue)) {
        // this.removeFocusOnRow();
        // setTimeout(() => {
        //   this.renderer.addClass(this.elementRef.nativeElement.children[0], 'active-record');
        //   this.elementRef.nativeElement.children[0].focus();
        // }, 500);
      }
    }
  }

}
