import { TestBed } from '@angular/core/testing';

import { GestioinUsuarios } from './gestioin-usuarios';

describe('GestioinUsuarios', () => {
  let service: GestioinUsuarios;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GestioinUsuarios);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
