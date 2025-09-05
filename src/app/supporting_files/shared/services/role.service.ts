import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RoleService {

  constructor() { }

  public roles: string[] = [];

  setRoles(roleList: string[]) {
    this.roles = roleList;
  }

  // hasAnyRole(allowedRoles: string[]): boolean {
  //   return allowedRoles.some(role => this.roles?.includes(role));
  // }


  hasAnyRole(allowedRoles: string[]): boolean {
    if (!Array.isArray(this.roles)) {
      console.error("Roles is not an array or is undefined:", this.roles);
      return false;
    }
  
    return allowedRoles.some(role =>
      this.roles.some(existingRole =>
        existingRole.trim().toLowerCase() === role.trim().toLowerCase()
      )
    );
  }
  


}
