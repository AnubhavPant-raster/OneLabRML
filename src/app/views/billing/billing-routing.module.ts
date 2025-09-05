import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BillExplorerComponent } from './bill-explorer/bill-explorer.component';
import { ReceiptExplorerComponent } from './receipt-explorer/receipt-explorer.component';
import { CashBillEntryComponent } from './cash-bill-entry/cash-bill-entry.component';
import { AuthGuard } from 'src/app/supporting_files/shared/services/auth/auth.guard';



const BILLING_ROUTES: Routes = [
    {
        path: '',
        children: [
            {
                path: 'bill-explorer',
                component: BillExplorerComponent,
                canActivate: [AuthGuard],
                data: {
                    componentName: 'BILL-EXPLORER',
                    moduleName: 'Billing'
                }
            },
            {
                path: 'receipt-explorer',
                component: ReceiptExplorerComponent,
                canActivate: [AuthGuard],
                data: {
                    componentName: 'RECEIPT-EXPLORER',
                    moduleName: 'Billing'
                }
            },
            {
                path: 'bill-entry',
                component: CashBillEntryComponent,
                canActivate: [AuthGuard],
                data: {
                    componentName: 'BILL_ENTRY',
                    moduleName: 'Billing'
                }
            }
        ]
    }

];

@NgModule({
    imports: [RouterModule.forChild(BILLING_ROUTES)],
    exports: [RouterModule]
})
export class BillingRoutingModule { }
