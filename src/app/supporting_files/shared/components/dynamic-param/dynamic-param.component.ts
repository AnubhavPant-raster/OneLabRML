import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FilterUtil } from '../../util/filter-util';

@Component({
  selector: 'app-dynamic-param',
  templateUrl: './dynamic-param.component.html',
  styleUrls: ['./dynamic-param.component.scss']
})
export class DynamicParamComponent {

  @Input() params!: string;
  @Input() showIsland: boolean = false;
  @Input() expand!: boolean;
  @Input() filterUtil!:FilterUtil;
  @Input() data!:String;
  @Input() link!:String;

  @Output() newEventEmitter= new EventEmitter();
  

}
