import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuOfTheDayAdmin } from './menu-of-the-day.admin';

describe('MenuOfTheDayAdmin', () => {
  let component: MenuOfTheDayAdmin;
  let fixture: ComponentFixture<MenuOfTheDayAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuOfTheDayAdmin],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuOfTheDayAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
