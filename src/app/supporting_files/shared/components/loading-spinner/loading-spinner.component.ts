import { Component, Input } from '@angular/core';

@Component({
  selector: 'lis-loading-spinner',
  templateUrl: './loading-spinner.component.html',
  styleUrls: ['./loading-spinner.component.scss']
})
export class LoadingSpinnerComponent {

  @Input() loadingText: string = 'Loading...';

}
