import { Pipe, PipeTransform } from '@angular/core';
import dayjs from 'dayjs';
import { convert24HrFormatToDate, utcToLocalDate } from '../util/validators/date-validator';

@Pipe({
  name: 'customDatePipe'
})
export class CustomDatePipe implements PipeTransform {

  transform(timeStr: string): string {
    const [time, _] = timeStr.split(':'); // Extract the hour part from HH:mm:ss
    const hour = parseInt(time, 10);
    const period = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12; // Convert hour to 12-hour format

    return `${hour12}:${timeStr.substr(3, 2)} ${period}`;
  }

}

