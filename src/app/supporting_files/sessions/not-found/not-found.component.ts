import { Component, HostBinding } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth/auth.service';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.scss']
})
export class NotFoundComponent {


  @HostBinding('class.full-height') fullHeight = true;
  public isUserHavePermission = false;

  constructor(private router: Router, public authService: AuthService) {
    if (this.router.getCurrentNavigation()?.extras.state) {
      this.isUserHavePermission = true;
    }
  }

}
