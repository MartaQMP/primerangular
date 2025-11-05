import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Formsbinding } from './formsbinding';

describe('Formsbinding', () => {
  let component: Formsbinding;
  let fixture: ComponentFixture<Formsbinding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Formsbinding]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Formsbinding);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
