import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Clickevents } from './clickevents';

describe('Clickevents', () => {
  let component: Clickevents;
  let fixture: ComponentFixture<Clickevents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Clickevents],
    }).compileComponents();

    fixture = TestBed.createComponent(Clickevents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
