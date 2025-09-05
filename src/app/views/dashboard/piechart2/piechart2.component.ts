import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import { DateRangeFilter } from 'src/app/supporting_files/shared/enums/date-range.enum';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { FilterUtil } from 'src/app/supporting_files/shared/util/filter-util';

@Component({
  selector: 'lis-piechart2',
  templateUrl: './piechart2.component.html',
  styleUrls: ['./piechart2.component.scss']
})
export class Piechart2Component implements OnInit {

  public pieChartOption = {};
  public filterUtil!: FilterUtil;

  constructor(public httpCoreApiService: HttpCoreApiService, public matSnackBar: MatSnackBar,
    private formBuilder: FormBuilder, public translateService: TranslateService) {
    this.filterUtil = new FilterUtil(formBuilder, matSnackBar, httpCoreApiService, true);
    this.filterUtil.setDateRangeForDashboardList();
    this.filterUtil.setTodayDateAsInitialDate();
  }


  ngOnInit(): void {
    this.loadLabTestChart();
    this.filterUtil.selectedCustomDate = DateRangeFilter.today;
  }

  public loadLabTestChart() {
    this.pieChartOption = {
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b}: {c} tests ({d}%)'
      },
      legend: {
        top: '5%',
        left: 'center'
      },
      series: [
        {
          name: 'Test Categories',
          type: 'pie',
          radius: ['40%', '70%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: '#fff',
            borderWidth: 2
          },
          label: {
            show: false,
            position: 'center'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 40,
              fontWeight: 'bold'
            }
          },
          labelLine: {
            show: false
          },
          data: [
            { value: 500, name: 'Blood Tests' },
            { value: 300, name: 'Urine Tests' },
            { value: 250, name: 'Genetic Testing' },
            { value: 200, name: 'Imaging (X-ray, MRI)' },
            { value: 150, name: 'COVID-19 Tests' }
          ]
        }
      ]
    };
  }


  /**
   * @description - Reset to default filters.
   */
  public resetToDefaultFilters() {
    this.filterUtil.selectedCustomDateTypeIndex = 3;
    this.filterUtil.selectedCustomDate = DateRangeFilter.today;
    this.filterUtil.historyFilterFormGroup.reset();
    this.filterUtil.setInitialDate();
  }


}
