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

import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpParams, HttpResponse } from '@angular/common/http';
import { showErrorMessage } from './raster-utils';
import { TranslateService } from '@ngx-translate/core';
import { Directive, OnDestroy } from '@angular/core';
import { catchError, of, Subscription } from 'rxjs';
import { HttpCoreApiService } from '../services/common/http-core-api.service';
import { PrintTemplateEnum } from '../enums/print-template-enum.enum';
import { lisBaseUrl } from './constants';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { PdfDialogComponentComponent } from 'src/app/supporting_files/shared/components/pdf-dialog-component/pdf-dialog-component.component';
import { MatDialog } from '@angular/material/dialog';


@Directive()
export class PrintUtil implements OnDestroy {

  public printTemplateEnum!: PrintTemplateEnum;
  public currentLocation!: Location;
  public isExportExcelClicked = false;
  public isExportPdfClicked = false;
  public isPrinted = false;
  public content!: SafeResourceUrl;
  public showPdfSpinner: boolean = false;

  public printReceiptUrl = lisBaseUrl + 'print-receipt';
  public printLabReportUrl = lisBaseUrl + 'printReport';
  // public printLabReportUrl = lisBaseUrl + 'print-microbiologylabReport';

  private subscription = new Subscription();

  constructor(private coreApiService: HttpCoreApiService,
    private matSnackBar: MatSnackBar,
    private sanitizer?: DomSanitizer,
    private translateService?: TranslateService,
    private dialog?: MatDialog,
  ) {

  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  /**
   * @description - Laser / Dot matrix print bill.
   * @param printTemplateEnum - Print template.
   * @param params - Constructed http params.
   * @param id - Id of the bill.
   * @param isLaserPrinter - Is laser printer.
   * @param isReprint - Is Reprint.
   * @param customDto - Patient bill dtos / Sale dto.
   */
  public printTemplate(printTemplateEnum: PrintTemplateEnum, params?: HttpParams, id?: any, isLaserPrinter = false,
    isReprint = false) {
    this.isPrinted = true;
    let httpParams = new HttpParams();
    let url!: string;
    if (params) {
      httpParams = params;
    }
    if (printTemplateEnum === PrintTemplateEnum.receipt) {
      httpParams = httpParams.set('receiptId', id);
      url = this.printReceiptUrl;
    }
    if (printTemplateEnum === PrintTemplateEnum.labReport) {
      httpParams = httpParams.set('labNumber', id);
      url = this.printLabReportUrl;
    }
    this.laserBillPrint(url, httpParams);
  }



  /**
   * @description - Get export report as byte array stream to convert it as downloadable file extension format.
   * @param mapParams - Map params for export report.
   * @param exportTemplateEnum - Export template enum.
   * @param isExport - Export as EXCEL/PDF
   */
  public exportReport(mapParams: Map<string, string>, exportTemplateEnum: PrintTemplateEnum, isExport?: boolean): void {
    if (isExport) {
      this.isExportExcelClicked = true;
    } else {
      this.isExportPdfClicked = true;
    }
    let url!: string;
    let urlPdf: string;
    let reportName: string;
    url = 'get-excel-export';
    // url = 'getResultAndReport-excel-export';
    if (exportTemplateEnum === PrintTemplateEnum.resultAndReport) {
      mapParams.set('reportType', '0');
    } else if (exportTemplateEnum === PrintTemplateEnum.pendingTestReport) {
      mapParams.set('reportType', '1');
    } else if (exportTemplateEnum === PrintTemplateEnum.dateWiseCountReport) {
      mapParams.set('reportType', '2');
    } else if (exportTemplateEnum === PrintTemplateEnum.centerWiseCountReport) {
      mapParams.set('reportType', '3');
    } else if (exportTemplateEnum === PrintTemplateEnum.monthlyStatementReport) {
      mapParams.set('reportType', '4');
    } else if (exportTemplateEnum === PrintTemplateEnum.summaryReport) {
      mapParams.set('reportType', '5');
    } else if (exportTemplateEnum === PrintTemplateEnum.testWiseCountReport) {
      mapParams.set('reportType', '6');
    } else if (exportTemplateEnum === PrintTemplateEnum.researchReport) {
      mapParams.set('reportType', '7');
    } else if (exportTemplateEnum === PrintTemplateEnum.worksheetReport) {
      mapParams.set('reportType', '8');
    } else if (exportTemplateEnum === PrintTemplateEnum.tatReport) {
      mapParams.set('reportType', '9');
    }
    if (isExport) {
      this.subscription.add(this.coreApiService.searchPaginationTypedValue(url, mapParams ?? new Map(), 'blob').pipe(catchError(error => {
        this.isExportExcelClicked = false;
        showErrorMessage(this.matSnackBar, error);
        return of(null);
      })).subscribe((data: HttpResponse<any>) => {
        this.isExportExcelClicked = false;
        const contentDispositionHeader = data.headers.get('content-disposition');
        const contentDispositionHeaderResult = contentDispositionHeader?.split(';')[1].trim().split('=')[1];
        const contentDispositionFileName = contentDispositionHeaderResult?.replace(/"/g, '');
        const blob = new Blob([data.body], { type: 'application/xlsx' });
        // const fileName = `${this.translateService.instant(reportName)}${dayjs().format(exportFileDateFormat)}.xlsx`;
        // this.fileSaverService.save(blob, contentDispositionFileName); // download excel
        console.log(blob);
        const url = window.URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = contentDispositionFileName as string; // Set the filename
        a.click(); // Trigger download

        window.URL.revokeObjectURL(url);
      }));
    }
    /* else {
       this.subscription.add(this.coreApiService.searchPaginationTypedValue(urlPdf, mapParams ?? new Map(), 'blob')
         .pipe(catchError(error => {
           this.isExportPdfClicked = false;
           showErrorMessage(this.matSnackBar, error, this.loggerInfo);
           return of(null);
         })).subscribe((data: HttpResponse<any>) => {
           this.isExportPdfClicked = false;
           const contentDispositionHeader = data.headers.get('content-disposition');
           const contentDispositionHeaderResult = contentDispositionHeader?.split(';')[1].trim().split('=')[1];
           const contentDispositionFileName = contentDispositionHeaderResult?.replace(/"/g, '');
           const blob = new Blob([data.body], { type: 'application/pdf' });
           // const fileName = `${this.translateService.instant(reportName)}${dayjs().format(exportFileDateFormat)}.pdf`;
           this.fileSaverService.save(blob, contentDispositionFileName); // download pdf
         }));
     }*/
  }

  /**
   * @description - Unsubscribe export excel.
   * @param cancelExportExcel - Cancel export excel event.
   */
  public unSubscribeExportExcel(cancelExportExcel: boolean) {
    this.subscription.unsubscribe();
    this.subscription = new Subscription();
    this.isExportExcelClicked = cancelExportExcel;
    this.isExportPdfClicked = cancelExportExcel;
  }

  /**
   * @description - Open browser print dialog.
   * @param arrayBuffer - Array buffer.
   */
  public openBrowserPrintDialog(arrayBuffer: ArrayBuffer, dialogCloseEvent?: any) {

    const file = new Blob([arrayBuffer], { type: 'application/pdf' });
    const fileURL = URL.createObjectURL(file);
    if (this.sanitizer) {
      this.content = this.sanitizer.bypassSecurityTrustResourceUrl(fileURL);

      // this.content = this.safePipe.transform(fileURL);
      // let dialogClosed = false;
      // printJS({
      //   type: 'pdf',
      //   printable: fileURL,
      //   showModal: true,
      //   modalMessage: this.translateService.instant('Retrieving'),
      //   onPrintDialogClose: () => {
      //     dialogClosed = true;
      //     // dialogCloseEvent(dialogClosed);
      //   }
      // });

      if (this.dialog) {
        this.dialog.open(PdfDialogComponentComponent, {
          data: { content: this.content },
          width: '50%',
          height: '70%'
        });
      }
    }
  }

  /**
   * @description - Laser bill print.
   * @param url - Print url.
   * @param param - Request param.
   * @param customDto - Patient bill dtos / Sale dto.
   */
  private laserBillPrint(url: string, param: HttpParams, customDto?: any) {
    if (customDto) {
      this.coreApiService.saveAsArrayBuffer(url, customDto as any, (data: ArrayBuffer) => {
        this.isPrinted = false;
        this.openBrowserPrintDialog(data);
      }, error => {
        this.isPrinted = false;
        showErrorMessage(this.matSnackBar, error.error);
      }, param);
    } else {
      this.showPdfSpinner = true;
      this.coreApiService.getResponse(url, (data: ArrayBuffer) => {
        this.isPrinted = false;
        this.showPdfSpinner = false;
        this.openBrowserPrintDialog(data);
      }, error => {
        this.isPrinted = false;
        this.showPdfSpinner = false;
        showErrorMessage(this.matSnackBar, 'No Data For Print');
      }, param, 'arraybuffer');
    }
  }

}
