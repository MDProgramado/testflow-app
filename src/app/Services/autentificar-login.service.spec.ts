import { TestBed } from '@angular/core/testing';

import { AutentificarLoginService } from './autentificar-login.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { provideFirebaseTesting } from '../../testing/firebase-testing';
describe('AutentificarLoginService', () => {
  let service: AutentificarLoginService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...provideFirebaseTesting()],imports: [HttpClientTestingModule]});
    service = TestBed.inject(AutentificarLoginService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
