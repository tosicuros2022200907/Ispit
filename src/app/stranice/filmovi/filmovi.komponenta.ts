import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Film } from '../../modeli/film.interfejs';
import { FilmServis } from '../../servisi/film.servis';
import { FilmKartaKomponenta } from '../../komponente/film-karta/film-karta.komponenta';
import { FilterFilmovaKomponenta } from '../../komponente/filter-filmova/filter-filmova.komponenta';

@Component({
  selector: 'app-filmovi',
  standalone: true,
  imports: [CommonModule, FilmKartaKomponenta, FilterFilmovaKomponenta],
  template: `
    <div style="padding-top: 90px;">
      <!-- Zaglavlje stranice -->
      <section class="py-4" style="background: var(--karta-pozadina); border-bottom: 3px solid var(--granica-boja);">
        <div class="container">
          <div class="row">
            <div class="col-12 text-center">
              <h1 class="naslov-veliki mb-3 tekst-gradijent">🎬 Svi filmovi</h1>
              <p class="lead">Otkrijte našu kompletnu kolekciju filmova</p>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Filteri -->
      <app-filter-filmova (promenaFiltera)="promenaFiltera($event)"></app-filter-filmova>
      
      <!-- Mreža filmova -->
      <section class="py-5">
        <div class="container">
          <!-- Informacije o rezultatima -->
          <div class="row mb-4" *ngIf="!ucitavanje">
            <div class="col-12 d-flex justify-content-between align-items-center">
              <p class="text-muted mb-0">
                Prikazano <strong>{{ filtriraniFilmovi.length }}</strong> od <strong>{{ filmovi.length }}</strong> filmova
              </p>
              <button class="btn btn-outline-primary btn-sm" *ngIf="imaAktivneFiltere()" (click)="resetujFiltere()">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-circle me-1" viewBox="0 0 16 16">
                  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                  <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
                </svg>
                Resetuj filtere
              </button>
            </div>
          </div>
          
          <!-- Filmovi -->
          <div class="filmovi-grid" *ngIf="!ucitavanje">
            <app-film-karta 
              *ngFor="let film of filtriraniFilmovi; trackBy: pracanjePoIdFilma" 
              [film]="film">
            </app-film-karta>
          </div>
          
          <!-- Stanje učitavanja -->
          <div class="row" *ngIf="ucitavanje">
            <div class="col-12 text-center py-5">
              <div class="spinner-border text-primary mb-3" role="status">
                <span class="visually-hidden">Učitavanje...</span>
              </div>
              <h4>Učitavamo filmove...</h4>
              <p class="text-muted">Molimo sačekajte trenutak</p>
            </div>
          </div>
          
          <!-- Nema rezultata -->
          <div class="row" *ngIf="!ucitavanje && filtriraniFilmovi.length === 0">
            <div class="col-12 text-center py-5">
              <div class="empty-state-icon">🎬</div>
              <h4>Nema rezultata</h4>
              <p class="text-muted mb-4">Pokušajte sa drugačijim kriterijumima pretrage.</p>
              <button class="btn btn-primary" (click)="resetujFiltere()">
                Resetuj filtere
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  `
})
export class FilmoviKomponenta implements OnInit {
  filmovi: Film[] = [];
  filtriraniFilmovi: Film[] = [];
  ucitavanje = true;
  trenutniFilter: {
    ocena: number, 
    pretraga: string, 
    zanrovi: string[], 
    godinaOd: number, 
    godinaDo: number, 
    reziser: string,
    glumac: string
  } = { 
    ocena: 0, 
    pretraga: '', 
    zanrovi: [], 
    godinaOd: 0, 
    godinaDo: 0, 
    reziser: '',
    glumac: ''
  };

  constructor(private filmServis: FilmServis) {}

  ngOnInit(): void {
    this.ucitajFilmove();
  }

  ucitajFilmove(): void {
    this.filmServis.dohvatiFilmove().subscribe({
      next: (filmovi) => {
        this.filmovi = filmovi;
        this.filtriraniFilmovi = filmovi;
        this.ucitavanje = false;
      },
      error: (greska) => {
        console.error('Greška pri učitavanju filmova:', greska);
        this.ucitavanje = false;
      }
    });
  }

  promenaFiltera(filter: {
    ocena: number, 
    pretraga: string,
    zanrovi: string[],
    godinaOd: number,
    godinaDo: number,
    reziser: string,
    glumac: string
  }): void {
    this.trenutniFilter = filter;
    this.primeniFiltere();
  }

  private primeniFiltere(): void {
    let filtrirani = this.filmovi;

    // Primeni filter ocene
    if (this.trenutniFilter.ocena > 0) {
      filtrirani = filtrirani.filter(film => 
        film.rating === this.trenutniFilter.ocena
      );
    }

    // Primeni filter pretrage
    if (this.trenutniFilter.pretraga.trim()) {
      const terminPretrage = this.trenutniFilter.pretraga.toLowerCase().trim();
      filtrirani = filtrirani.filter(film =>
        film.title.toLowerCase().includes(terminPretrage) ||
        film.description.toLowerCase().includes(terminPretrage) ||
        film.director.toLowerCase().includes(terminPretrage) ||
        film.genre.toLowerCase().includes(terminPretrage)
      );
    }
    
    // Primeni filter žanrova
    if (this.trenutniFilter.zanrovi.length > 0) {
      filtrirani = filtrirani.filter(film => 
        film.zanrovi && this.trenutniFilter.zanrovi.every(zanr => 
          film.zanrovi?.includes(zanr)
        )
      );
    }
    
    // Primeni filter godina
    if (this.trenutniFilter.godinaOd > 0) {
      filtrirani = filtrirani.filter(film => 
        film.godina && film.godina >= this.trenutniFilter.godinaOd
      );
    }
    
    if (this.trenutniFilter.godinaDo > 0) {
      filtrirani = filtrirani.filter(film => 
        film.godina && film.godina <= this.trenutniFilter.godinaDo
      );
    }
    
    // Primeni filter režisera
    if (this.trenutniFilter.reziser) {
      filtrirani = filtrirani.filter(film => 
        film.reziser === this.trenutniFilter.reziser
      );
    }
    
    // Primeni filter glumaca
    if (this.trenutniFilter.glumac) {
      filtrirani = filtrirani.filter(film => 
        film.glumci && film.glumci.includes(this.trenutniFilter.glumac)
      );
    }

    this.filtriraniFilmovi = filtrirani;
  }

  resetujFiltere(): void {
    this.trenutniFilter = { 
      ocena: 0, 
      pretraga: '',
      zanrovi: [],
      godinaOd: 0,
      godinaDo: 0,
      reziser: '',
      glumac: ''
    };
    this.filtriraniFilmovi = this.filmovi;
  }

  imaAktivneFiltere(): boolean {
    return this.trenutniFilter.ocena > 0 || 
           this.trenutniFilter.pretraga.trim().length > 0 ||
           this.trenutniFilter.zanrovi.length > 0 ||
           this.trenutniFilter.godinaOd > 0 ||
           this.trenutniFilter.godinaDo > 0 ||
           this.trenutniFilter.reziser !== '' ||
           this.trenutniFilter.glumac !== '';
  }

  pracanjePoIdFilma(index: number, film: Film): number {
    return film.id;
  }
}