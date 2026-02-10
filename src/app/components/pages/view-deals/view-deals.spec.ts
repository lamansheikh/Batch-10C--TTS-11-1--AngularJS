import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewDeals } from './view-deals';

describe('ViewDeals', () => {
  let component: ViewDeals;
  let fixture: ComponentFixture<ViewDeals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewDeals]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewDeals);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
