import { EnvironmentProviders } from '@angular/core';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

/**
 * Firebase para os testes unitários.
 *
 * Os serviços injetam `Auth` e `Firestore`. Sem estes providers, o TestBed
 * falha com "No provider for Firestore/Auth" antes de o teste começar.
 *
 * O projeto é falso (`demo-testes`) e não há credencial real: os testes
 * não falam com o projeto de produção.
 */
export function provideFirebaseTesting(): EnvironmentProviders[] {
  return [
    provideFirebaseApp(() =>
      initializeApp({
        apiKey: 'chave-de-teste',
        authDomain: 'demo-testes.firebaseapp.com',
        projectId: 'demo-testes',
        appId: '1:000000000000:web:0000000000000000',
      }),
    ),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
  ];
}
