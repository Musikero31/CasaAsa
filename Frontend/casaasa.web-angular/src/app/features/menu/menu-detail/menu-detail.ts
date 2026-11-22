import { Component, inject, viewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuItemInfo } from '../../../shared/components/menu-item-info/menu-item-info';
import { MenuDetailModel } from '../../../shared/models/menu/menu-detail.model';
import { MenuApiService } from '../../../shared/services/features/menu-api.service';

@Component({
  selector: 'casa-menu-detail',
  imports: [MenuItemInfo],
  templateUrl: './menu-detail.html',
  styleUrl: './menu-detail.scss',
})
export class MenuDetail implements OnInit {
  private _menuFormBuilder = inject(FormBuilder);
  private _menuApiService = inject(MenuApiService);
  private _route = inject(ActivatedRoute);
  private _router = inject(Router);

  childMenuItem = viewChild.required(MenuItemInfo);
  
  isReadonly = false;
  pageTitle: string | undefined;

  menuDetailItem: MenuDetailModel | null = null;
  //readonly menuDetail = this._menuFormBuilder.control<MenuDetailModel | null>(null);
  readonly menuDetail = this._menuFormBuilder.group({
    menuId: 0,
    name: ['', [Validators.required]],
    description: ['', [Validators.required]],
    categoryId: [0, [Validators.required, Validators.min(1)]],
    price: [0, [Validators.required, Validators.min(1)]],
    //imageUrl: ['']
  })

  constructor() {}

  ngOnInit(): void {
    this.pageTitle = this._route.snapshot.routeConfig?.title as string;
    const menuDetailId = Number(this._route.snapshot.params['id']);
    if (menuDetailId > 0) {
      this.populateMenuDetails(menuDetailId);
    }
  }
  
  onSave() {
    if (this.menuDetail.invalid) {
      this.menuDetail.markAllAsTouched();
      return;
    }

    const menuData = this.menuDetail.value as MenuDetailModel;

    const request$ = menuData.menuId < 1 
      ? this._menuApiService.createNewMenu(menuData) 
      : this._menuApiService.updateMenu(menuData);
    
    request$.subscribe({
      next: (response) => {
        console.log("Menu details saved successfully:", response);
        alert("Menu details saved successfully.");
        this._router.navigate(['/admin/menu-list']);
      },
      error: (err) => {
        console.error("Failed to save menu details:", err);
      }
    })
  }

  onCancel() {
    this.childMenuItem().clearFields();
  }

  populateMenuDetails(menuId: number) : void {
    this._menuApiService.getMenuDetails(menuId).subscribe({
      next: (result: MenuDetailModel) => {
        this.menuDetailItem = result;
        this.menuDetail.setValue(result);
      },
      error: (err) => {
        console.error("Failed to load menu details:", err);
      }
    });
  }

  
}
