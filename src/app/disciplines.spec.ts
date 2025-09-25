import { TestBed } from '@angular/core/testing';
import { DisciplinesService as Disciplines } from './disciplines-service';

describe('Discipline', () => {
  let service: Disciplines;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Disciplines);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
