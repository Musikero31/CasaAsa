import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuOfTheDayCustomer } from './menu-of-the-day.customer';

describe('MenuOfTheDayCustomer', () => {
  let component: MenuOfTheDayCustomer;
  let fixture: ComponentFixture<MenuOfTheDayCustomer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuOfTheDayCustomer],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuOfTheDayCustomer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
