import { TestBed } from '@angular/core/testing';
import { Lib } from './lib';

describe('Lib', () => {
  let service: Lib;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Lib);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
