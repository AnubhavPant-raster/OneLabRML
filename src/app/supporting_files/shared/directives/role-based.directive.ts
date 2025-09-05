import { Directive, Input, OnInit, TemplateRef, ViewContainerRef } from '@angular/core';
import { RoleService } from '../services/role.service';

@Directive({
  selector: '[appRoleBased]'
})
export class RoleBasedDirective implements OnInit {

  @Input() appRoleBased!: string[];

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainerRef: ViewContainerRef,
    private roleService: RoleService
  ) { }

  ngOnInit() {
    if (this.roleService.hasAnyRole(this.appRoleBased)) {
      this.viewContainerRef.createEmbeddedView(this.templateRef);
    } else {
      this.viewContainerRef.clear();
    }
  }

}
