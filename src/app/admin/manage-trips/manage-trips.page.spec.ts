import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManageTripsPage } from './manage-trips.page';

describe('ManageTripsPage', () => {
  let component: ManageTripsPage;
  let fixture: ComponentFixture<ManageTripsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ManageTripsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
