import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sumarnumeros } from './sumarnumeros';

describe('Sumarnumeros', () => {
  let component: Sumarnumeros;
  let fixture: ComponentFixture<Sumarnumeros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Sumarnumeros]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sumarnumeros);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
