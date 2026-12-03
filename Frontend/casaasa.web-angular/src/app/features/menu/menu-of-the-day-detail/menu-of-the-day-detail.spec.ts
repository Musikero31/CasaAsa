import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuOfTheDayDetail } from './menu-of-the-day-detail';

describe('MenuOfTheDayDetail', () => {
  let component: MenuOfTheDayDetail;
  let fixture: ComponentFixture<MenuOfTheDayDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuOfTheDayDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuOfTheDayDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
