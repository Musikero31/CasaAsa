import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MenuItemInfo } from '../../../shared/components/menu-item-info/menu-item-info';
import { MenuOfTheDayApiService } from '../../../shared/services/features/menu-of-the-day-api.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'casa-menu-of-the-day-detail',
  imports: [MenuItemInfo, ReactiveFormsModule],
  templateUrl: './menu-of-the-day-detail.html',
  styleUrl: './menu-of-the-day-detail.scss',
})
export class MenuOfTheDayDetail implements OnInit {
  // This component displays the menu item details for the day
  // and allows admin to manage them.

  private _detailFormBuilder = inject(FormBuilder);
  private _menuOfTheDayApiService = inject(MenuOfTheDayApiService);
  private _route = inject(ActivatedRoute);

  pageTitle: string | undefined;

  detailForm = this._detailFormBuilder.group({
    menuOfTheDayId: [0], // This is the menu of the day group
    menuItemId: [0], // This is the menu detail id that is added
    detailId: [0], // This is the menu of the day detail id
    menuItem: this._detailFormBuilder.control<MenuItemInfo | null>(null)
  });

  constructor() { }

  ngOnInit(): void { 
    this.pageTitle = this._route.snapshot.routeConfig?.title as string;
    alert(this.pageTitle);
  }

}
