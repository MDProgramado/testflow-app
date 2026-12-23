import { TestBed } from '@angular/core/testing';

import { AuthPermissionService } from './auth-permission.service';

import { provideToastr } from 'ngx-toastr';
import { provideFirebaseTesting } from '../../testing/firebase-testing';
describe('AuthPermissionService', () => {
  let service: AuthPermissionService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...provideFirebaseTesting(), provideToastr()],
    });
    service = TestBed.inject(AuthPermissionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
