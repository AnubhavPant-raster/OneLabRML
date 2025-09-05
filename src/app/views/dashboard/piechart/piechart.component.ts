import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import { combineLatest, debounceTime, Observable, of, startWith } from 'rxjs';
import { DateRangeFilter } from 'src/app/supporting_files/shared/enums/date-range.enum';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { FilterUtil } from 'src/app/supporting_files/shared/util/filter-util';
import { mapToHttpParams, showErrorMessage } from 'src/app/supporting_files/shared/util/raster-utils';

@Component({
  selector: 'lis-piechart',
  templateUrl: './piechart.component.html',
  styleUrls: ['./piechart.component.scss']
})
export class PiechartComponent {

  chartOption: any;
  rawData: any[] = [];

  public filterUtil!: FilterUtil;
  public dashboardDtos!: Observable<any>;
  public transactionCollections: any = [];
  public loading = false;
  public chartData: any = [];
  private getTransactionCollectionsDtoUrl = lisBaseUrl + 'getDashboardArray';

  constructor(public httpCoreApiService: HttpCoreApiService, public matSnackBar: MatSnackBar,
    private formBuilder: FormBuilder, public translateService: TranslateService) {
    this.filterUtil = new FilterUtil(formBuilder, matSnackBar, httpCoreApiService, true);

    this.filterUtil.setDateRangeForDashboardList();
    this.filterUtil.setTodayDateAsInitialDate();
  }

  ngOnInit(): void {

    this.filterUtil.selectedCustomDate = DateRangeFilter.today;

    combineLatest([
      this.filterUtil.historyFilterFormGroup.valueChanges.pipe(
        startWith([]),
        debounceTime(200)
      )
    ]).subscribe(() => {
      if (this.filterUtil.historyFilterFormGroup.valid) {
        this.loadDepartmentWiseCount();
      }
    });
    // this.loadChart();
    // const dataUrl = 'assets/json/chart.json'; // Update path if needed
    // this.http.get<any[]>(dataUrl).subscribe((data) => {
    //   this.rawData = data;
    //   this.initChart(data); // Initialize the chart with data
    // });
  }

  initChart(data: any[]) {
    const hospitals = [
      'Apollo Hospital',
      'Fortis Healthcare',
      'Max Healthcare',
      'AIIMS',
      'Medanta - The Medicity',
      'Kokilaben Dhirubhai Ambani Hospital',
      'Breach Candy Hospital',
      'Sree Chitra Tirunal Institute',
    ];

    const datasetWithFilters: any = [];
    const seriesList: any = [];

    // Generate datasets and series for each hospital
    hospitals.forEach((hospital) => {
      const datasetId = 'dataset_' + hospital;
      datasetWithFilters.push({
        id: datasetId,
        fromDatasetId: 'dataset_raw',
        transform: {
          type: 'filter',
          config: {
            and: [
              { dimension: 'Year', gte: 2000 },
              { dimension: 'Hospital', '=': hospital },
            ],
          },
        },
      });
      seriesList.push({
        type: 'line',
        datasetId: datasetId,
        showSymbol: false,
        name: hospital,
        endLabel: {
          show: true,
          formatter: (params: any) => {
            const year = params.data.Year;
            const revenue = params.data.Revenue;
            const hospitalName = params.data.Hospital || 'Unknown Hospital';
            return `${hospitalName}: ${year} - ₹${revenue}`;
          },
        },
        labelLayout: {
          moveOverlap: 'shiftY',
        },
        emphasis: {
          focus: 'series',
        },
        encode: {
          x: 'Year',
          y: 'Revenue',
          label: ['Hospital', 'Revenue'],
          itemName: 'Year',
          tooltip: ['Revenue'],
        },
      });
    });

    // Chart options
    this.chartOption = {
      animationDuration: 10000,
      dataset: [
        {
          id: 'dataset_raw',
          source: data,
        },
        ...datasetWithFilters,
      ],
      title: {
        text: 'Yearly Revenue From Clients',
        textStyle: {
          fontFamily: 'Open Sans, Helvetica Neue, sans-serif',
        },

      },
      tooltip: {
        order: 'valueDesc',
        trigger: 'axis',
      },
      xAxis: {
        type: 'category',
        nameLocation: 'middle',
      },
      yAxis: {
        name: 'Revenue (₹)',
      },
      grid: {
        right: 140,
        top: 80,
      },
      series: seriesList,
    };
  }

  loadDepartmentWiseCount() {
    this.loading = true;
    this.httpCoreApiService.getOne(this.getTransactionCollectionsDtoUrl, (dashboardDtos: any) => {

      this.dashboardDtos = of(dashboardDtos);
      this.chartData = dashboardDtos[0];
      console.log(this.chartData.length);
      this.loadChart(dashboardDtos);
      this.loading = false;
    }, error => {
      this.loading = false;
      showErrorMessage(this.matSnackBar, error);
    }, mapToHttpParams(this.filterUtil.getHistoryFiltersParams(this.filterUtil.historyFilters)));
  }

  loadChart(data: any): void {
    this.chartOption = {
      title: {
        // text: 'Medical Department - Sample Collections Today',
        left: 'center',
        textStyle: {
          fontSize: 18,
          fontWeight: 'bold'
        }
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      xAxis: {
        type: 'category',
        data: data[0],
        axisLabel: {
          fontSize: 8,
          fontStyle: 'italic',
          fontWeight: 'bold',
          color: (params: any) => {
            // const colors = ['#8B5E3C', '#567189', '#C2A878', '#6B705C', '#9A8C98'];
            // const colors = ['#8B5E3C', '#567189', '#C2A878', '#6B705C', '#9A8C98'];
            const colors = ['#6D5B4B', '#5A6F7C', '#A99C86', '#7C8377', '#8F758E'];


            return colors[params.index];
          },
          formatter: (value: string) => `{a|${value}}`,
          rich: {
            a: {
              fontSize: 10,
              fontStyle: 'italic',
              fontWeight: 'bold'
            }
          }
        }
      },
      yAxis: {
        type: 'value',
        name: 'Samples Collected',
        axisLabel: {
          fontSize: 12
        }
      },
      series: [
        {
          name: 'Samples Collected',
          type: 'bar',
          data: data[1],
          barWidth: '50%',
          itemStyle: {
            color: (params: any) => {
              // const colors = ['#FF5733', '#33B5E5', '#FFC107', '#8E44AD', '#28B463'];
              // const colors = ['#D67C66', '#6AA5C8', '#E0B857', '#A27FAE', '#73A382'];
              const colors = ['#E66A4E', '#4FA7D1', '#F1C232', '#9B5FB5', '#48A06A'];
              return colors[params.dataIndex];
            },
            borderRadius: [5, 5, 0, 0]
          },
          label: {
            show: true,
            position: 'top',
            color: '#000',
            fontSize: 12,
            fontWeight: 'bold'
          }
        }
      ],
      grid: {
        left: '10%',
        right: '10%',
        bottom: '15%'
      }
    };
  }


  /**
   * @description - Reset to default filters.
   */
  public resetToDefaultFilters() {
    this.filterUtil.selectedCustomDateTypeIndex = 3;
    this.filterUtil.selectedCustomDate = DateRangeFilter.today;
    this.filterUtil.historyFilterFormGroup.reset();
    this.filterUtil.setTodayDateAsInitialDate();
  }


}
