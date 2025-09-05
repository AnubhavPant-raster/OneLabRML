import { Location } from '@angular/common';
import { Component, HostBinding, Inject, OnInit, Optional } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { startWith } from 'rxjs';
import { isPresentAndHasValue } from 'src/app/supporting_files/shared/components/breadcrumb/breadcrumb.component';
import { DeltaCheckFilterDto } from 'src/app/supporting_files/shared/models/delta-check-filter-dto';
import { DeltaTestList } from 'src/app/supporting_files/shared/models/delta-check-testlist';
import { LabPatient } from 'src/app/supporting_files/shared/models/labpatient';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { FilterUtil } from 'src/app/supporting_files/shared/util/filter-util';
import { mapToHttpParams, showErrorMessage } from 'src/app/supporting_files/shared/util/raster-utils';

@Component({
  selector: 'app-chart-viewer',
  templateUrl: './chart-viewer.component.html',
  styleUrls: ['./chart-viewer.component.scss']
})
export class ChartViewerComponent implements OnInit {
  @HostBinding('class.full-height') fullHeight = true;
  @HostBinding('class.delta-check-card') applyDeltaCheckClass!: boolean;
  public hideFilters!: boolean;
  public departmentWiseTestList: DeltaTestList[] = [];
  public testListUrl = lisBaseUrl + 'getDeltaCheckTest';
  public chartDataUrl = lisBaseUrl + 'getDeltaCheckResult';
  public chartOption: any[] = []
  public labPatient = new LabPatient();
  public filterUtil!: FilterUtil;

  constructor(private router: Router,
    @Optional() public dialogRef: MatDialogRef<ChartViewerComponent>,
    private route: ActivatedRoute,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any,
    private coreApiService: HttpCoreApiService,
    private matSnackBar: MatSnackBar,
    public dialog: MatDialog,
    public formBuilder: FormBuilder,
    public location: Location) {

    if (this.data) {
      this.labPatient = this.data.object;
    } else {
      const labPatient = this.router.getCurrentNavigation()?.extras?.state?.['labPatientData'];
      if (labPatient) {
        this.labPatient = Object.assign({}, labPatient);
        console.log(labPatient);
      } else {
        this.location.back();
      }
    }
    // this.isInDialog = !!dialogRef;
  }

  public getTestList() {
    let params = mapToHttpParams(this.filterUtil.getHistoryFiltersParams(this.filterUtil.historyFilters));
    params = params.append('patientReferenceNumber', this.labPatient.patientReferenceNumber);
    this.coreApiService.getAll(this.testListUrl, (testList: DeltaTestList[]) => {
      console.log(testList);
      if (isPresentAndHasValue(testList)) {
        this.departmentWiseTestList = testList;
      }
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    }, params
    )
  }

  ngOnInit() {
    this.filterUtil = new FilterUtil(this.formBuilder, this.matSnackBar, this.coreApiService, true);
    this.filterUtil.setlastThreeMonthAsInitialDate();

    this.filterUtil.dateRange.valueChanges.pipe(startWith([])).subscribe(() => {
      if (this.filterUtil.historyFilterFormGroup.valid) {
        this.getTestList();
        this.chartOption = [];
      }
    });

  }

  toggleSelection(labTest: any) {
    labTest.selected = !labTest.selected;
  }

  submitSelection() {
    const selectedItems = this.departmentWiseTestList.flatMap((department: DeltaTestList) =>
      department.testList.filter((test: DeltaCheckFilterDto) => test.selected)
    );
    this.getChartData(selectedItems);
  }

  public getChartData(testList: DeltaCheckFilterDto[]) {

    let params = mapToHttpParams(this.filterUtil.getHistoryFiltersParams(this.filterUtil.historyFilters));
    params = params.append('patientReferenceNumber', this.labPatient.patientReferenceNumber);

    this.coreApiService.save(this.chartDataUrl, testList, (data: any) => {
      if (isPresentAndHasValue(data)) {
        this.chartOption = data.map((value: any) => this.createChartOptions(value));
      } else {
        this.chartOption = []
      }
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    }, params);
  }


  /*createChartOptions(data: any) {
    return {
      // backgroundColor: '#f4f4f4',
      title: {
        text: data.labTestName,
        left: 'center',
        textStyle: {
          color: '#333',
          fontFamily: 'Open Sans, sans-serif',
          fontSize: 18,
          fontWeight: 'bold',
          letterSpacing: '0.5'
        }
      },
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(50, 50, 50, 0.7)',
        borderColor: '#333',
        borderWidth: 1,
        textStyle: {
          color: '#fff',
          fontFamily: 'Open Sans, sans-serif',
          fontSize: 12
        },
        axisPointer: {
          type: 'shadow',
          shadowStyle: {
            color: 'rgba(150,150,150,0.2)'
          }
        }
      },
      grid: {
        bottom: '20%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: data.resultDate,
        axisLabel: {
          fontSize: 10,
          fontFamily: 'Open Sans, sans-serif',
          color: '#555',
          rotate: 45
        },
        axisLine: {
          lineStyle: {
            color: '#888'
          }
        },
        axisTick: {
          alignWithLabel: true
        }
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          fontSize: 12,
          fontFamily: 'Open Sans, sans-serif',
          color: '#555',
          margin: 20
        },
        axisLine: {
          lineStyle: {
            color: '#888'
          }
        },
        splitLine: {
          lineStyle: {
            type: 'dashed',
            color: '#ccc'
          }
        }
      },
      dataZoom: [
        {
          type: 'slider',
          show: true,
          xAxisIndex: 0,
          start: 0,
          end: 100,
          height: 20,
          handleSize: '100%',
          handleStyle: {
            // color: '#05465b',
            borderColor: '#ccc',
            borderWidth: 1
          },
          fillerColor: 'rgba(5, 70, 91, 0.2)',
          textStyle: {
            color: '#000'
          },
          brushStyle: {
            color: 'rgba(5, 70, 91, 0.2)'
          },
          handleIcon: 'path://M8.5,1.5v5H5v2H2v5H8.5zM14.5,13.5v-5H11v-2H8v-5H14.5z'
        },
        {
          type: 'inside',
          xAxisIndex: 0,
          start: 0,
          end: 100
        }
      ],
      series: [
        {
          name: data.labTestName,
          type: 'line',
          data: data.resultValue,
          smooth: true,
          showSymbol: true,
          symbol: 'circle',
          symbolSize: 13,
          lineStyle: {
            color: '#334b5c',
            width: 3
          },
          itemStyle: {
            color: '#05465b',
            borderColor: '#fff',
            borderWidth: 2
          },
          label: {
            show: true,
            position: 'top',
            color: '#707475',
            fontSize: 12,
            fontFamily: 'Open Sans, sans-serif',
            fontWeight: 'bold'
          }

        }
      ],
      toolbox: {
        feature: {
          saveAsImage: {
            title: 'Save Image',
            show: true,
            iconStyle: {
              borderColor: '#05465b'
            }
          },

          restore: {
            title: 'Restore'
          },
          magicType: {
            type: ['line', 'bar'],
            title: {
              line: 'Switch to Line Chart',
              bar: 'Switch to Bar Chart'
            }
          }
        }
      }
    };
  }*/


  createChartOptions(data: any) {
    return {
      title: {
        text: data.labTestName,
        left: 'start',
        textStyle: {
          color: '#2c3e50',
          fontFamily: "'Palatino Linotype', 'Trebuchet MS', 'Garamond', serif",
          fontSize: 15,
          fontWeight: 'bold',
        },
      },
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        borderColor: '#34495e',
        borderWidth: 1,
        textStyle: {
          color: '#ecf0f1',
          fontFamily: 'Roboto, Arial, sans-serif',
          fontSize: 14,
        },
        axisPointer: {
          type: 'cross',
          crossStyle: {
            color: '#95a5a6',
          },
        },
      },
      grid: {
        top: '15%',
        left: '1%',
        right: '1%',
        bottom: '5%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: data.resultDate,
        axisLine: {
          lineStyle: {
            color: '#bdc3c7',
          },
        },
        axisLabel: {
          color: '#2c3e50',
          fontSize: 10,
          rotate: 0,
          fontWeight: 'bold',
        },
      },
      yAxis: {
        type: 'value',
        splitLine: {
          lineStyle: {
            type: 'dashed',
            color: '#ecf0f1',
          },
        },
        axisLine: {
          lineStyle: {
            color: '#bdc3c7',
          },
        },
        axisLabel: {
          color: '#2c3e50',
          fontSize: 12,
          fontWeight: 'bold',
        },
      },
      /* dataZoom: [
         {
           type: 'slider',
           show: true,
           start: 0,
           end: 100,
           height: 10, // Smaller height for the tracker
           bottom: '5%', // Position the tracker closer to the bottom
           handleSize: '80%', // Adjust the size of the handle
           handleStyle: {
             color: '#3498db',
             borderColor: '#ecf0f1',
             borderWidth: 1,
             shadowBlur: 4,
             shadowColor: 'rgba(0, 0, 0, 0.2)', // Subtle shadow for better visual appearance
           },
           fillerColor: 'rgba(52, 152, 219, 0.3)', // Soft filler color
           borderColor: 'rgba(52, 152, 219, 0.8)', // Border for the tracker
           textStyle: {
             color: '#34495e',
           },
         },
         {
           type: 'inside',
           start: 0,
           end: 100,
         },
       ],*/
      dataZoom: [
        {
          type: 'inside', // Enables zooming with gestures and mouse wheel
          start: 0, // Initial start percentage of zoom
          end: 100, // Initial end percentage of zoom
          zoomLock: false, // Allows zooming without visual elements
        },
      ],
      series: [
        {
          name: data.labTestName,
          type: 'line',
          data: data.resultValue,
          smooth: true,
          showSymbol: true,
          symbol: 'circle',
          symbolSize: 10,
          lineStyle: {
            width: 4,
            color: '#4454c3',
          },
          itemStyle: {
            color: '#4454c3',
            borderColor: '#ecf0f1',
            borderWidth: 2,
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(68, 84, 195, 0.6)' },
                { offset: 1, color: 'rgba(68, 84, 195, 0)' },
              ],
            },
          },
          label: {
            show: true,
            position: 'top',
            color: '#2c3e50',
            fontWeight: 'bold',
            fontSize: 12,
          },
        },
      ],
      toolbox: {
        feature: {
          saveAsImage: {
            title: 'Save Image',
            show: true,
            iconStyle: {
              // borderColor: '#2980b9',
            },
          },
          restore: {
            title: 'Restore',
            iconStyle: {
              // borderColor: '#27ae60',
            },
          },
          magicType: {
            type: ['line', 'bar'],
            title: {
              line: 'Switch to Line Chart',
              bar: 'Switch to Bar Chart',
            },
            iconStyle: {
              // borderColor: '#e67e22',
            },
          },
        },
      },
      color: ['#3498db', '#2ecc71', '#e74c3c'],
      animationDuration: 1500,
      animationEasing: 'elasticOut',
    };
  }

  calculateTrendLine(data: any): any[] {
    const n = data.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;

    data.forEach((value: any, index: number) => {
      sumX += index;
      sumY += parseFloat(value);
      sumXY += index * parseFloat(value);
      sumXX += index * index;
    });

    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;
    return data.map((_: any, index: number) => (slope * index + intercept).toFixed(2));

  }



}




