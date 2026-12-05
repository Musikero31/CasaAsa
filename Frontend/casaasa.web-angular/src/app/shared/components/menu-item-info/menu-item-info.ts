import { Component, DestroyRef, forwardRef, 
  inject, OnInit, Input, 
  OnChanges, 
  SimpleChanges} from '@angular/core';
import { MenuApiService } from '../../services/features/menu-api.service';
import { ControlValueAccessor, FormBuilder, FormGroup, NG_VALIDATORS, NG_VALUE_ACCESSOR,
  ReactiveFormsModule, 
  ValidationErrors, 
  Validators} from '@angular/forms';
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
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => MenuItemInfo),
      multi: true
    }
  ]
})
export class MenuItemInfo implements OnInit, OnChanges, ControlValueAccessor, Validators {
  
  private _menuApiService = inject(MenuApiService);
  private _destroyRef = inject(DestroyRef);
  private _menuItemFormBuilder = inject(FormBuilder);
  //private _cdRef = inject(ChangeDetectorRef);

  @Input() isReadonly = false;
  @Input() menuDetailItem: MenuDetailModel | null = null;

  private onMenuItemChange = (_: MenuDetailModel | null) => {};
  private onMenuItemTouched = () => {};
  private onValidatorChange = () => {};

  categories: MenuCategoryModel[] = [];

  readonly menuItemForm = this._menuItemFormBuilder.nonNullable.group({
      menuId: [0],
      name: ['', Validators.required],
      description: this._menuItemFormBuilder.control<string | null>(null),
      categoryId: [0, [Validators.required, Validators.min(1)]],
      price: [0, [Validators.required, Validators.min(1)]],
      //imageUrl: this._menuItemFormBuilder.control<string | null>(null)
  });

  constructor() { 
    alert("menu-item-info component is called");
  }

  writeValue(value: MenuDetailModel | null): void {
    if (!value) {
        this.menuItemForm.reset({
            menuId: 0,
            name: '',
            description: null,
            categoryId: 0,
            price: 0,
            //imageUrl: null
        }, { emitEvent: false });

        return;
    }

    this.menuItemForm.patchValue(value, {
        emitEvent: false
    });
  }

  registerOnChange(fn: (value: MenuDetailModel | null) => void): void {
    this.onMenuItemChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onMenuItemTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    if (isDisabled) {
        this.menuItemForm.disable();
    } else {
        this.menuItemForm.enable();
    }
  }

  ngOnInit(): void {
    this.loadCategories();
    alert("ngOnInit Read-only: " + this.isReadonly);

    this.menuItemForm.valueChanges
        .pipe(takeUntilDestroyed(this._destroyRef))
        .subscribe(() => {

            const menuData = this.menuItemForm.getRawValue();

            if (this.menuItemForm.valid) {
                this.onMenuItemChange(menuData);
            } 
            else {
                this.onMenuItemChange(null);
            }

            this.onValidatorChange();
        });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isReadonly']) {
      if (this.isReadonly) {
        this.menuItemForm.disable({ emitEvent: false });
      } else {
        this.menuItemForm.enable({ emitEvent: false });
      }
    }

    alert("ngOnChanges Read-only: " + this.isReadonly);

    if (changes['menuDetailItem'] && this.menuDetailItem) {
      this.menuItemForm.patchValue(this.menuDetailItem, { emitEvent: false });
    }
  }

  validate(): ValidationErrors | null {
    return this.menuItemForm.valid ? null : { menuItemInvalid: true };
  }

  registerOnValidatorChange(fn: () => void): void {
    this.onValidatorChange = fn;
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
    this.menuItemForm.reset();
  }
}