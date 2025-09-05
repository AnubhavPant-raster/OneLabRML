/*
 * **************************************************************************
 *    CONFIDENTIAL AND PROPRIETARY
 *
 *    The source code and other information contained herein is the confidential and the exclusive property of
 *    Raster Images Pvt. Ltd. and is subject to the terms and conditions in your end user license agreement.
 *    This source code, and any other information contained herein, shall not be copied, reproduced, published,
 *    displayed or distributed, in whole or in part, in any medium, by any means, for any purpose except as
 *    expressly permitted under such license agreement.status
 *
 *    Copyright Raster Images Pvt. Ltd.
 *
 *    ALL RIGHTS RESERVED
 *  **************************************************************************
 */
//  Commonly this class used to set params. This is for client use.

import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

export class HistoryFilters {

  public status: string | null | undefined;
  // public returnType?: any | null;
  public stockIndentType?: string | null;
  // public filterType?: string | null;
  // public docType?: string | null = null;
  // public documentType?: string | null;
  public dateRange?: string | null;
  // public dateRange?: DateRangeFilter | StockDateRangeFilter | ShortExpiryStock;
  public dateFrom?: any;
  public dateTo?: any;
  // public location?: any;
  // public toLocationId?: any;
  // public fromLocationId?: any;
  // public financialYear?: string | null;
  public selectedDateRange?: Array<Date> | null;
  // public dateFromUtc?: any;
  // public dateToUtc?: any;
  // public minimumAmount?: number | null;
  // public maximumAmount?: number | null;
  // public paymentDateType?: string | null;
  // public forceClose?: any;
  public locationId?: any;
  // public supplierId?: any;
  // public selectedTabIndex?: any;
  public searchValue?: any;
  // public filterSearchText?: string;
  // public productGroup?: any;
  // public productCategory?: any;
  // public manufacturer?: Manufacturer[] = [];
  // public rack?: Rack | null = null;
  // public bins?: Bin[] = [];
  // public user?: any;
  // public timeZone?: any;
  // public outwardRequestFlag?: any;
  // public purchaseReturnTypeIds?: PurchaseReturnType[] | null;
  // public supplierList?: Supplier[] = [];
  // public locked?: boolean;
  public cancelled?: boolean;
  // public saleStatus?: any;
  // public isProvisionalSale?: any;
  // public isLandedCostSale?: any;
  public productId?: string;
  // public productGroupId?: string;
  // public productCategoryId?: string;
  // public patientSearchType?: PatientSearchType;
  // public createdBy?: string;
  public isCancelBill?: boolean;
  public isUnCancelBill?: boolean;
  public fromDate?: Date;
  public toDate?: Date;
  // public locationCtrl?: Location;
  public paginator!: MatPaginator;
  public sort!: MatSort;
  public searchText!: string;
  public createdDate?: Date; // Used in cash register
  public vendorSoftwareId?: string;
}
