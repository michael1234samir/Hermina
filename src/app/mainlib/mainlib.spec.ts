import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Mainlib } from './mainlib';

describe('Mainlib', () => {
  let component: Mainlib;
  let fixture: ComponentFixture<Mainlib>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mainlib],
    }).compileComponents();

    fixture = TestBed.createComponent(Mainlib);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
