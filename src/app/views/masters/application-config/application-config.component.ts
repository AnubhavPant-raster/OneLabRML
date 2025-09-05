import { AfterViewInit, ChangeDetectorRef, Component, HostBinding, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { Config } from 'src/app/supporting_files/shared/models/config';
import { showErrorMessage } from 'src/app/supporting_files/shared/util/raster-utils';
import { isPresentAndHasValue } from 'src/app/supporting_files/shared/components/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-application-config',
  templateUrl: './application-config.component.html',
  styleUrls: ['./application-config.component.scss']
})
export class ApplicationConfigComponent extends AbstractMastersDirective implements OnInit, AfterViewInit {

  @HostBinding('class.full-height') fullHeight = true;
  public formOnSubmit = false;
  public selectedRackIndex = 0;
  public roleLoading: boolean = false;
  public appConfigUrl = lisBaseUrl + 'get-app-config';
  public confiUpdateUrl = lisBaseUrl + 'save-app-config';

  public configMenuList = new MatTableDataSource<any>;
  public configDataList = new MatTableDataSource<any>;

  displayedColumns: string[] = ['name'];
  displayedColumns1: string[] = ['#', 'role'];


  constructor(public router: Router,
    private dialog: MatDialog,
    private formBuilder: FormBuilder,
    private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    private changeDetectorRef: ChangeDetectorRef,
    public errorSnackBar: MatSnackBar) {
    super(coreApiService, paginationService, errorSnackBar, dialog);

  }


  ngOnInit(): void {
    this.configMenuList.data = [{ role: 'Lis Config' }];
    this.loadUserGroups();
  }


  private loadUserGroups() {
    this.roleLoading = true;
    this.coreApiService.getAll(this.appConfigUrl, (config: Config[]) => {
      if (isPresentAndHasValue(config)) {
        this.configDataList.data = config;
      }
      this.roleLoading = false;
    }, (error) => {
      this.roleLoading = false;
      showErrorMessage(this.matSnackBar, error);
    }
    )
  };


  public saveConfigurations() {
    this.formOnSubmit = true;
    this.coreApiService.update(this.confiUpdateUrl, this.configDataList.data, (configList: Config[]) => {
      this.formOnSubmit = false;
      this.loadUserGroups();
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });


  }


  public onUserGroupRowClick(selectedRow: any, index: any) {
    this.selectedRackIndex = index;
  }
}
