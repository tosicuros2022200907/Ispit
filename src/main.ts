import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

import { ZaglavljeKomponenta } from './app/komponente/zaglavlje/zaglavlje.komponenta';
import { PocetnaKomponenta } from './app/stranice/pocetna/pocetna.komponenta';
import { FilmoviKomponenta } from './app/stranice/filmovi/filmovi.komponenta';
import { DetaljiFilmaKomponenta } from './app/stranice/detalji-filma/detalji-filma.komponenta';
import { PrijavaKomponenta } from './app/stranice/prijava/prijava.komponenta';
import { RegistracijaKomponenta } from './app/stranice/registracija/registracija.komponenta';
import { SacuvaniFilmoviKomponenta } from './app/stranice/sacuvani-filmovi/sacuvani-filmovi.komponenta';
import { ONamaKomponenta } from './app/stranice/o-nama/o-nama.komponenta';
import { ProfilKomponenta } from './app/stranice/profil/profil.komponenta';
import { StudentZonaKomponenta } from './app/stranice/student-zone/student-zone.komponenta';
import { DogadjajiKomponenta } from './app/stranice/dogadjaji/dogadjaji.komponenta';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ZaglavljeKomponenta],
  styles: [`
    main {
      min-height: 100vh;
      padding-bottom: 40px;
    }
  `],
  template: `
    <app-zaglavlje></app-zaglavlje>
    <main>
      <router-outlet></router-outlet>
    </main>
  `
})
export class App {}

const rute = [
  { path: '', component: PocetnaKomponenta },
  { path: 'filmovi', component: FilmoviKomponenta },
  { path: 'film/:id', component: DetaljiFilmaKomponenta },
  { path: 'prijava', component: PrijavaKomponenta },
  { path: 'registracija', component: RegistracijaKomponenta },
  { path: 'sacuvani-filmovi', component: SacuvaniFilmoviKomponenta },
  { path: 'profil', component: ProfilKomponenta },
  { path: 'o-nama', component: ONamaKomponenta },
  { path: 'student-zone', component: StudentZonaKomponenta },
  { path: 'dogadjaji', component: DogadjajiKomponenta },
  { path: '**', redirectTo: '' }
];

bootstrapApplication(App, {
  providers: [
    provideRouter(rute),
    provideHttpClient()
  ]
});