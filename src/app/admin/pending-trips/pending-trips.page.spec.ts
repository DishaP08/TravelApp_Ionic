import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PendingTripsPage } from './pending-trips.page';

describe('PendingTripsPage', () => {
  let component: PendingTripsPage;
  let fixture: ComponentFixture<PendingTripsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingTripsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
