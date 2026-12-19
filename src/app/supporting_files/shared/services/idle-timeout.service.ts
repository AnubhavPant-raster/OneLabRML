import { Injectable, NgZone } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { Subscription, timer } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IdleTimeoutService {

  private readonly idleTime = 30 * 60 * 1000; // 30 minutes
  private idleTimer?: Subscription;
  private isLoggingOut = false;

  private readonly activityEvents = [
    'mousemove',
    'mousedown',
    'keydown',
    'scroll',
    'touchstart',
    'click'
  ];

  constructor(
    private http: HttpClient,
    private router: Router,
    private ngZone: NgZone
  ) {}

  startWatching(): void {
    if (!localStorage.getItem('oauthToken')) {
      return;
    }

    this.stopWatching();
    this.isLoggingOut = false;

    this.ngZone.runOutsideAngular(() => {
      this.activityEvents.forEach(event => {
        window.addEventListener(event, this.resetTimer);
      });
    });

    this.resetTimer();
  }

  private resetTimer = (): void => {
    if (this.isLoggingOut) {
      return;
    }

    this.idleTimer?.unsubscribe();

    if (!localStorage.getItem('oauthToken')) {
      this.stopWatching();
      return;
    }

    this.idleTimer = timer(this.idleTime).subscribe(() => {
      this.ngZone.run(() => this.logout());
    });
  };

  private logout(): void {
    if (this.isLoggingOut) {
      return;
    }

    this.isLoggingOut = true;
    this.idleTimer?.unsubscribe();

    const token = localStorage.getItem('oauthToken');

    if (!token) {
      this.finishLogout();
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.http.get('http://localhost:8090/api/logout', { headers })
      .subscribe({
        next: () => this.finishLogout(),
        error: () => this.finishLogout()
      });
  }

  private finishLogout(): void {
    this.stopWatching();
    localStorage.clear();

    this.ngZone.run(() => {
      this.router.navigate(['/login']);
    });
  }

  stopWatching(): void {
    this.idleTimer?.unsubscribe();
    this.idleTimer = undefined;

    this.activityEvents.forEach(event => {
      window.removeEventListener(event, this.resetTimer);
    });
  }
}
