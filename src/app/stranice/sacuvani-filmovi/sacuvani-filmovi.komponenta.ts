import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FilmServis } from '../../servisi/film.servis';
import { AutentifikacijaServis } from '../../servisi/autentifikacija.servis';
import { FilmKartaKomponenta } from '../../komponente/film-karta/film-karta.komponenta';
import { Film } from '../../modeli/film.interfejs';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sacuvani-filmovi',
  standalone: true,
  imports: [CommonModule, RouterModule, FilmKartaKomponenta],
  template: `
    <div style="padding-top: 90px;">
      <!-- Zaglavlje stranice -->
      <section class="py-4" style="background: var(--karta-pozadina); border-bottom: 3px solid var(--granica-boja);">
        <div class="container">
          <div class="row">
            <div class="col-12 text-center">
              <h1 class="naslov-veliki mb-3 tekst-gradijent">⭐ Sačuvani filmovi</h1>
              <p class="lead">Vaša lična kolekcija omiljenih filmova</p>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Sačuvani filmovi -->
      <section class="py-5">
        <div class="container">
          <!-- Broj filmova -->
          <div class="row mb-4" *ngIf="sacuvaniFilmovi.length > 0">
            <div class="col-12">
              <p class="text-muted">
                Imate {{ sacuvaniFilmovi.length }} sačuvan{{ sacuvaniFilmovi.length === 1 ? '' : 'ih' }} film{{ sacuvaniFilmovi.length === 1 ? '' : 'ova' }}
              </p>
            </div>
          </div>
          
          <!-- Mreža filmova -->
          <div class="row" *ngIf="sacuvaniFilmovi.length > 0">
            <app-film-karta 
              *ngFor="let film of sacuvaniFilmovi; trackBy: pracanjePoIdFilma" 
              [film]="film">
            </app-film-karta>
          </div>
          
          <!-- Prazno stanje -->
          <div class="row" *ngIf="sacuvaniFilmovi.length === 0">
            <div class="col-12 text-center py-5">
              <div style="font-size: 5rem; margin-bottom: 2rem;">⭐</div>
              <h3 class="mb-3">Još nema sačuvanih filmova</h3>
              <p class="text-muted mb-4 lead">
                Počnite da istražujete i sačuvajte svoje omiljene filmove!
              </p>
              <div>
                <a routerLink="/filmovi" class="btn btn-primary btn-lg me-3">
                  Pregledaj filmove
                </a>
                <a routerLink="/" class="btn btn-outline-primary btn-lg">
                  Početna strana
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `
})
export class SacuvaniFilmoviKomponenta implements OnInit, OnDestroy {
  sacuvaniFilmovi: Film[] = [];
  private pretplata: Subscription = new Subscription();

  constructor(
    private filmServis: FilmServis,
    private autentifikacijaServis: AutentifikacijaServis,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.autentifikacijaServis.daLiJePrijavljen()) {
      this.router.navigate(['/prijava']);
      return;
    }

    this.pretplata.add(
      this.filmServis.dohvatiSacuvaneFilmove$().subscribe(filmovi => {
        this.sacuvaniFilmovi = filmovi;
      })
    );
  }

  ngOnDestroy(): void {
    this.pretplata.unsubscribe();
  }

  pracanjePoIdFilma(index: number, film: Film): number {
    return film.id;
  }
}