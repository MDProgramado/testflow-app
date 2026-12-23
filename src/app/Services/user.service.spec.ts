import { TestBed } from '@angular/core/testing';

import { UserService } from './user.service';

import { provideFirebaseTesting } from '../../testing/firebase-testing';
describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...provideFirebaseTesting()],
    });
    service = TestBed.inject(UserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
