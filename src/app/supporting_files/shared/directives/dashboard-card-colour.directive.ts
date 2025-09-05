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
import { DocTypeEnum } from '../enums/doc-type-enum';
import { TransactionCollection } from '../enums/transaction-collection.enum';
import { SaleCollectionSeriesColor } from '../enums/sale-collection-series-color.enum';
import { SaleReturnCollectionSeriesColor } from '../enums/sale-return-collection-series-color.enum';
import { OverallCollectionSeriesColor } from '../enums/overall-collection-series-color.enum';
import { LandedCostSeriesColor } from '../enums/landed-cost-series-colour.enum';


@Directive({
  selector: '[lisDashboardCardColour]'
})

export class DashboardCardColourDirective implements OnChanges {

  @Input() collectionCard!: string;
  @Input() docType!: DocTypeEnum;

  constructor(private renderer: Renderer2, private elementRef: ElementRef) { }

  /** TODO - Commented for added hover animation in the css.
   *
   * @description - Listener to apply css box shadow property while mouse enters into the element.
   */
  /* @HostListener('mouseenter') onMouseEnter(){
    var color;
    if (this.docType === DocTypeEnum.transactionCollection) {
      color = (TransactionCollection[this.collectionCard as keyof typeof TransactionCollection]).toString();
    } else if (this.docType === DocTypeEnum.landedCostSaleTransaction) {
      color = (LandedCostSeriesColor[this.collectionCard as keyof typeof LandedCostSeriesColor]).toString();
    } else if (this.docType === DocTypeEnum.saleCollection) {
      color = (SaleCollectionSeriesColor[this.collectionCard as keyof typeof SaleCollectionSeriesColor]).toString();
    } else if (this.docType === DocTypeEnum.overallCollection) {
      color = (OverallCollectionSeriesColor[this.collectionCard as keyof typeof OverallCollectionSeriesColor]).toString();
    } else if (this.docType === DocTypeEnum.saleReturnCollection) {
      color = (SaleReturnCollectionSeriesColor[this.collectionCard as keyof typeof SaleReturnCollectionSeriesColor]).toString();
    }
    this.renderer.setStyle(this.elementRef.nativeElement, 'box-shadow', `0px 0px 3px 5px rgba(${this.getRGBFromHexa(color)}, 0.4)`);
  } */

  /** TODO - Commented for added hover animation in the css.
   *
   * @description - Listener to remove css box shadow property while mouse leaves the element.
   */
  /* @HostListener('mouseleave') onMouseLeave(){
    this.renderer.removeStyle(this.elementRef.nativeElement, 'box-shadow');
  } */

  ngOnChanges(changes: SimpleChanges): void {
    let color!: string;
    if (this.docType === DocTypeEnum.transactionCollection) {
      color = (TransactionCollection[this.collectionCard as keyof typeof TransactionCollection]).toString();
    } else if (this.docType === DocTypeEnum.saleCollection) {
      color = (SaleCollectionSeriesColor[this.collectionCard as keyof typeof SaleCollectionSeriesColor]).toString();
    } else if (this.docType === DocTypeEnum.saleReturnCollection) {
      color = (SaleReturnCollectionSeriesColor[this.collectionCard as keyof typeof SaleReturnCollectionSeriesColor]).toString();
    } else if (this.docType === DocTypeEnum.overallCollection) {
      color = (OverallCollectionSeriesColor[this.collectionCard as keyof typeof OverallCollectionSeriesColor]).toString();
    } else if (this.docType === DocTypeEnum.landedCostSaleTransaction) {
      color = (LandedCostSeriesColor[this.collectionCard as keyof typeof LandedCostSeriesColor]).toString();
    }
    /*if (color) {
      this.renderer.setStyle(this.elementRef.nativeElement, 'background-color', `rgba(${this.getRGBFromHexa(color)}, 0.2)`);
      if (this.elementRef?.nativeElement?.querySelector('.card-icon')) {
        this.renderer.setStyle(this.elementRef?.nativeElement?.querySelector('.card-icon'),
        'background-color', `rgba(${this.getRGBFromHexa(color)}, 1)`);
        this.renderer.setStyle(this.elementRef?.nativeElement?.querySelector('.mat-body-2'),
        'color', `rgba(${this.getRGBFromHexa(color)}, 1)`);
      }
    }*/

    if (color) {
      const rgbaColor = `rgba(${this.getRGBFromHexa(color)}, 0.2)`;
      const gradient = `linear-gradient(45deg, ${rgbaColor}, rgba(${this.getRGBFromHexa(color)}, 0.6))`;

      this.renderer.setStyle(this.elementRef.nativeElement, 'background-image', gradient);
      const cardIcon = this.elementRef?.nativeElement?.querySelector('.card-icon');
      if (cardIcon) {
        this.renderer.setStyle(cardIcon, 'background-color', `rgba(${this.getRGBFromHexa(color)}, 1)`);
        this.renderer.setStyle(cardIcon, 'background-image', 'none');
      }

      const matBody = this.elementRef?.nativeElement?.querySelector('.mat-body-2');
      if (matBody) {
        this.renderer.setStyle(matBody, 'color', `rgba(${this.getRGBFromHexa(color)}, 1)`);
      }
    }
  }

  /**
   * @description - Method to get RGB value of hexa.
   * @param color
   */
  /* private getRGBFromHexa(color: string) {
     // Convert the hex color to RGB values
     const hex = color.replace('#', '');
     const r = parseInt(hex.substring(0, 2), 16);
     const g = parseInt(hex.substring(2, 4), 16);
     const b = parseInt(hex.substring(4, 6), 16);
     return `${r}, ${g}, ${b}`;
   }*?
 
 
 
   /**
  * @description - Method to get a darker RGB value of a hex color.
  * @param color - The hex color string (e.g., "#RRGGBB").
  * @param darkenFactor - Factor to darken the color (default is 0.8 for 20% darker).
  */
  private getRGBFromHexa(color: string, darkenFactor: number = 0.8): string {

    const hex = color.replace('#', '');
    let r = parseInt(hex.substring(0, 2), 16);
    let g = parseInt(hex.substring(2, 4), 16);
    let b = parseInt(hex.substring(4, 6), 16);

    r = Math.max(0, Math.min(255, Math.floor(r * darkenFactor)));
    g = Math.max(0, Math.min(255, Math.floor(g * darkenFactor)));
    b = Math.max(0, Math.min(255, Math.floor(b * darkenFactor)));

    return `${r}, ${g}, ${b}`;
  }


}
