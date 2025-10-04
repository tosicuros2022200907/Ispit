import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Film } from '../../modeli/film.interfejs';
import { Ocena } from '../../modeli/ocena.interfejs';
import { OcenaServis } from '../../servisi/ocena.servis';
import { AutentifikacijaServis } from '../../servisi/autentifikacija.servis';

@Component({
  selector: 'app-ocena-filma',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="ocena-container">
      <h3 class="mb-4">Ocene i komentari</h3>
      
      <!-- Forma za ocenjivanje -->
      <div *ngIf="prijavljen" class="ocena-forma mb-4">
        <h4>Vaša ocena</h4>
        
        <div class="zvezdice-container mb-3">
          <div class="zvezdice-input">
            <span 
              *ngFor="let star of [1, 2, 3, 4, 5]" 
              class="zvezda" 
              [class.aktivna]="star <= trenutnaOcena"
              (mouseenter)="hoverOcena = star"
              (mouseleave)="hoverOcena = 0"
              (click)="izaberiOcenu(star)"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
              </svg>
            </span>
          </div>
          <div class="ocena-vrednost ms-2">
            {{ hoverOcena > 0 ? hoverOcena : trenutnaOcena || 0 }}/5
          </div>
        </div>
        
        <div class="mb-3">
          <label for="komentar" class="form-label">Vaš komentar (opciono):</label>
          <textarea 
            id="komentar" 
            class="form-control" 
            rows="3" 
            [(ngModel)]="trenutniKomentar"
            placeholder="Podelite vaše mišljenje o filmu..."
          ></textarea>
        </div>
        
        <button 
          class="btn btn-primary" 
          (click)="sacuvajOcenu()" 
          [disabled]="trenutnaOcena === 0"
        >
          {{ postojecaOcena ? 'Ažuriraj ocenu' : 'Pošalji ocenu' }}
        </button>
        
        <button 
          *ngIf="postojecaOcena" 
          class="btn btn-outline-danger ms-2" 
          (click)="obrisiOcenu()"
        >
          Obriši ocenu
        </button>
      </div>
      
      <!-- Prijava potrebna -->
      <div *ngIf="!prijavljen" class="alert alert-info mb-4">
        <p class="mb-0">Morate biti prijavljeni da biste ocenili film.</p>
        <a [routerLink]="['/prijava']" class="btn btn-primary btn-sm mt-2">Prijavi se</a>
      </div>
      
      <!-- Statistika ocena -->
      <div class="ocena-statistika mb-4">
        <div class="d-flex align-items-center">
          <div class="prosecna-ocena">{{ (statistika.prosecnaOcena || 0).toFixed(1) }}</div>
          <div class="ms-3">
            <div class="zvezdice-prikaz">
              <div class="zvezdice-pozadina">
                <span class="zvezda" *ngFor="let star of [1, 2, 3, 4, 5]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                  </svg>
                </span>
              </div>
              <div class="zvezdice-popunjeno" [style.width.%]="statistika.prosecnaOcena * 20"></div>
            </div>
            <div class="ocena-info">
              {{ statistika.ukupnoOcena }} ocena, {{ statistika.brojKomentara }} komentara
            </div>
          </div>
        </div>
      </div>
      
      <!-- Lista komentara -->
      <div class="komentari-lista">
        <h4 class="mb-3">Komentari korisnika</h4>
        
        <div *ngIf="ocene.length === 0" class="alert alert-light">
          Još uvek nema komentara za ovaj film. Budite prvi koji će podeliti svoje mišljenje!
        </div>
        
        <div *ngFor="let ocena of ocene" class="komentar-kartica mb-3">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <div class="korisnik-info">
              <span class="korisnik-email">{{ prikaziEmail(ocena) }}</span>
              <span class="korisnik-datum ms-2 text-muted">
                {{ ocena.datumKreiranja | date:'dd.MM.yyyy' }}
              </span>
            </div>
            <div class="ocena-zvezdice">
              <span class="zvezda aktivna" *ngFor="let star of [1, 2, 3, 4, 5].slice(0, ocena.ocena)">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                </svg>
              </span>
              <span class="zvezda" *ngFor="let star of [1, 2, 3, 4, 5].slice(ocena.ocena)">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                </svg>
              </span>
            </div>
          </div>
          
          <div *ngIf="ocena.komentar" class="komentar-tekst">
            {{ ocena.komentar }}
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .ocena-container {
      padding: 20px;
      background-color: var(--karta-pozadina);
      border-radius: 8px;
      box-shadow: var(--senka);
    }
    
    .zvezdice-container {
      display: flex;
      align-items: center;
    }
    
    .zvezdice-input {
      display: flex;
    }
    
    .zvezda {
      cursor: pointer;
      color: #ccc;
      transition: color 0.2s ease;
    }
    
    .zvezda.aktivna {
      color: #ffc107;
    }
    
    .ocena-vrednost {
      font-weight: bold;
      font-size: 1.2rem;
    }
    
    .prosecna-ocena {
      font-size: 2.5rem;
      font-weight: bold;
      color: var(--primary-color);
      line-height: 1;
    }
    
    .zvezdice-prikaz {
      position: relative;
      display: inline-block;
    }
    
    .zvezdice-pozadina {
      display: flex;
      color: #e0e0e0;
    }
    
    .zvezdice-popunjeno {
      position: absolute;
      top: 0;
      left: 0;
      white-space: nowrap;
      overflow: hidden;
      color: #ffc107;
    }
    
    .ocena-info {
      font-size: 0.9rem;
      color: #666;
    }
    
    .komentar-kartica {
      padding: 15px;
      border-radius: 8px;
      background-color: white;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }
    
    .korisnik-email {
      font-weight: bold;
    }
    
    .korisnik-datum {
      font-size: 0.85rem;
    }
    
    .komentar-tekst {
      margin-top: 10px;
      white-space: pre-line;
    }
  `]
})
export class OcenaFilmaKomponenta implements OnInit {
  @Input() film!: Film;
  
  ocene: Ocena[] = [];
  statistika = { ukupnoOcena: 0, prosecnaOcena: 0, brojKomentara: 0 };
  
  prijavljen: boolean = false;
  postojecaOcena: Ocena | null = null;
  trenutnaOcena: number = 0;
  trenutniKomentar: string = '';
  hoverOcena: number = 0;
  
  constructor(
    private ocenaServis: OcenaServis,
    private autentifikacijaServis: AutentifikacijaServis
  ) {}
  
  ngOnInit(): void {
    this.prijavljen = this.autentifikacijaServis.daLiJePrijavljen();
    
    if (this.film && this.film.id) {
      this.dohvatiOcene();
      this.dohvatiStatistiku();
      
      if (this.prijavljen) {
        this.dohvatiOcenuKorisnika();
      }
    }
  }
  
  dohvatiOcene(): void {
    this.ocenaServis.dohvatiOceneZaFilm(this.film.id).subscribe({
      next: (ocene) => {
        // Sortiraj ocene - prvo one sa komentarima, pa po datumu (novije prvo)
        this.ocene = ocene.sort((a, b) => {
          // Prvo proveri da li oba imaju komentar
          const aImaKomentar = a.komentar && a.komentar.trim().length > 0;
          const bImaKomentar = b.komentar && b.komentar.trim().length > 0;
          
          if (aImaKomentar && !bImaKomentar) return -1;
          if (!aImaKomentar && bImaKomentar) return 1;
          
          // Ako oba imaju ili nemaju komentar, sortiraj po datumu
          return new Date(b.datumKreiranja).getTime() - new Date(a.datumKreiranja).getTime();
        });
      },
      error: (err) => console.error('Greška pri dohvatanju ocena:', err)
    });
  }
  
  dohvatiStatistiku(): void {
    this.ocenaServis.dohvatiStatistikuZaFilm(this.film.id).subscribe({
      next: (statistika) => {
        this.statistika = statistika;
      },
      error: (err) => console.error('Greška pri dohvatanju statistike:', err)
    });
  }
  
  dohvatiOcenuKorisnika(): void {
    this.ocenaServis.dohvatiOcenuKorisnika(this.film.id).subscribe({
      next: (ocena) => {
        if (ocena) {
          this.postojecaOcena = ocena;
          this.trenutnaOcena = ocena.ocena;
          this.trenutniKomentar = ocena.komentar || '';
        }
      },
      error: (err) => console.error('Greška pri dohvatanju ocene korisnika:', err)
    });
  }
  
  izaberiOcenu(ocena: number): void {
    this.trenutnaOcena = ocena;
  }
  
  sacuvajOcenu(): void {
    if (this.trenutnaOcena === 0) return;
    
    this.ocenaServis.dodajOcenu(
      this.film.id, 
      this.trenutnaOcena, 
      this.trenutniKomentar
    ).subscribe({
      next: (ocena) => {
        this.postojecaOcena = ocena;
        this.dohvatiOcene();
        this.dohvatiStatistiku();
      },
      error: (err) => console.error('Greška pri čuvanju ocene:', err)
    });
  }
  
  obrisiOcenu(): void {
    if (!this.postojecaOcena || !this.postojecaOcena.id) return;
    
    this.ocenaServis.obrisiOcenu(this.postojecaOcena.id).subscribe({
      next: (uspesno) => {
        if (uspesno) {
          this.postojecaOcena = null;
          this.trenutnaOcena = 0;
          this.trenutniKomentar = '';
          this.dohvatiOcene();
          this.dohvatiStatistiku();
        }
      },
      error: (err) => console.error('Greška pri brisanju ocene:', err)
    });
  }
  
  prikaziEmail(ocena: Ocena): string {
    // Don't replace @ with HTML entity as it causes issues
    return ocena.korisnikEmail || '';
  }
}
