import { Injectable } from '@angular/core';
import { Device } from '../models/device';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private storageKey = 'selectedLocationDevice';
  private bindedLocationDevice: BehaviorSubject<Device | null>;

  /**
   * @description - Observable for location device.
   */
  public locationDevice$: Observable<Device | null>;

  constructor() {

    const storedDevice = localStorage.getItem(this.storageKey);
    const initialDevice: Device | null = storedDevice ? JSON.parse(storedDevice) : null;

    this.bindedLocationDevice = new BehaviorSubject<Device | null>(initialDevice);
    this.locationDevice$ = this.bindedLocationDevice.asObservable();
  }

  /**
   * @description - Get location device as observable.
   */
  public getLocationDevice(): Observable<Device | null> {
    return this.bindedLocationDevice.asObservable();
  }

  /**
   * @description - Get current location device value.
   */
  public getCurrentLocationDevice(): Device | null {
    return this.bindedLocationDevice.value;
  }

  /**
   * @description - Set location device and persist in localStorage.
   * @param locationDevice
   */
  public setLocationDevice(locationDevice: Device): void {
    this.bindedLocationDevice.next(locationDevice);
    localStorage.setItem(this.storageKey, JSON.stringify(locationDevice));
  }

  /**
   * @description - Clear location device (on logout or reset).
   */
  public clearLocationDevice(): void {
    this.bindedLocationDevice.next(null);
    localStorage.removeItem(this.storageKey);
  }
}
