import { Component, DestroyRef, forwardRef, 
  inject, OnInit, Input, 
  OnChanges, input } from '@angular/core';
import { MenuApiService } from '../../services/features/menu-api.service';
import { FormGroup, NG_VALUE_ACCESSOR,
  ReactiveFormsModule } from '@angular/forms';
import { MenuDetailModel } from '../../models/menu/menu-detail.model';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MenuCategoryModel } from '../../models/menu/menu-category.model';

@Component({
  selector: 'menu-item-info',
  imports: [ReactiveFormsModule],
  templateUrl: './menu-item-info.html',
  styleUrl: './menu-item-info.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MenuItemInfo),
      multi: true
    }
  ]
})
export class MenuItemInfo implements OnInit, OnChanges {
  
  private _menuApiService = inject(MenuApiService);
  private _destroyRef = inject(DestroyRef);
  //private _cdRef = inject(ChangeDetectorRef);

  @Input() isReadonly = false;
  @Input() menuDetailItem: MenuDetailModel | null = null;

  categories: MenuCategoryModel[] = [];

  readonly menuItemForm = input.required<FormGroup>();

  constructor() { }

  ngOnInit(): void {
    this.loadCategories();

    this.menuItemForm().valueChanges
        .pipe(takeUntilDestroyed(this._destroyRef))
        .subscribe(value => {
            console.log('Form values:', value);
        });
  }

  ngOnChanges(): void {
    if (this.menuDetailItem) {
      this.menuItemForm().patchValue(this.menuDetailItem, { emitEvent: false });
    }
  }

  private loadCategories(): void {
    this._menuApiService.getMenuCategories()
      .pipe(takeUntilDestroyed(this._destroyRef))
      .subscribe({
        next: (result) => {
          this.categories = result;
          //this._cdRef.detectChanges();

          console.log("Loaded categories:", this.categories);
        },
        error: (err) => {
          console.error("Failed to load categories:", err);
        }
      });
  }

  clearFields(): void {
    this.menuItemForm().reset();
  }
}