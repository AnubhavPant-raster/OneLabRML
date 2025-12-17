import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LicenseService {

  private daysSubject = new BehaviorSubject<number | null>(null);
  public days$ = this.daysSubject.asObservable();

  constructor() {
    const saved = localStorage.getItem('licenseDays');
    if (saved !== null) {
      this.daysSubject.next(Number(saved));
    }
  }

  setLicenseDays(days: number) {
    localStorage.setItem('licenseDays', days.toString());
    this.daysSubject.next(days);
  }

  getLicenseDays(): number | null {
    return this.daysSubject.value;
  }
}