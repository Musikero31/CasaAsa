import { Component, inject, OnInit } from '@angular/core';
import { MenuItemInfo } from '../../../shared/components/menu-item-info/menu-item-info';

@Component({
  selector: 'casa-menu-of-the-day.admin',
  templateUrl: './menu-of-the-day.admin.html',
  styleUrl: './menu-of-the-day.admin.scss',
})
export class MenuOfTheDayAdmin implements OnInit {
  
  // This component lists the menu items for the day 
  // and allows admin to manage them.
  // It is here where the lock date is set for the entire menu.
  constructor() { }

  ngOnInit(): void { 
    
  }
}

