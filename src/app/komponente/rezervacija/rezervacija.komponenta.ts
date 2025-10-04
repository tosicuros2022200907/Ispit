import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Film } from '../../modeli/film.interfejs';
import { TerminProjekcije } from '../../modeli/rezervacija.interfejs';
import { RezervacijaServis } from '../../servisi/rezervacija.servis';
import { AutentifikacijaServis } from '../../servisi/autentifikacija.servis';

@Component({
  selector: 'app-rezervacija',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="rezervacija-container">
      <h3 class="mb-4">Rezervacija karata</h3>
      
      <!-- Prijava potrebna -->
      <div *ngIf="!prijavljen" class="alert alert-info">
        <p class="mb-0">Morate biti prijavljeni da biste rezervisali karte.</p>
        <a [routerLink]="['/prijava']" class="btn btn-primary btn-sm mt-2">Prijavi se</a>
      </div>
      
      <!-- Forma za rezervaciju -->
      <div *ngIf="prijavljen && !rezervacijaUspesna">
        <div class="mb-4">
          <label class="form-label">Izaberite datum i vreme projekcije:</label>
          <div class="termini-grid">
            <div 
              *ngFor="let termin of termini" 
              class="termin-kartica" 
              [class.izabran]="izabraniTermin?.id === termin.id"
              [class.popunjen]="termin.dostupnaMesta === 0"
              (click)="izaberiTermin(termin)"
            >
              <div class="termin-datum">{{ termin.datum | date:'dd.MM.yyyy' }}</div>
              <div class="termin-vreme">{{ termin.vreme }}</div>
              <div class="termin-sala">{{ termin.sala }}</div>
              <div class="termin-mesta">
                <span [class.text-danger]="termin.dostupnaMesta < 10">
                  {{ termin.dostupnaMesta }} / {{ termin.ukupnoMesta }}
                </span> 
                slobodnih mesta
              </div>
              <div class="termin-cena">{{ termin.cena }} RSD</div>
            </div>
          </div>
          <div *ngIf="termini.length === 0" class="alert alert-warning mt-3">
            Nema dostupnih termina za ovaj film.
          </div>
        </div>
        
        <div *ngIf="izabraniTermin" class="mb-4">
          <label for="brojMesta" class="form-label">Broj mesta:</label>
          <div class="d-flex align-items-center">
            <button 
              class="btn btn-outline-secondary" 
              type="button" 
              (click)="smanjiMesta()"
              [disabled]="brojMesta <= 1"
            >-</button>
            <input 
              type="number" 
              id="brojMesta" 
              class="form-control mx-2 text-center" 
              [(ngModel)]="brojMesta" 
              min="1" 
              [max]="izabraniTermin.dostupnaMesta"
              style="width: 80px;"
            >
            <button 
              class="btn btn-outline-secondary" 
              type="button" 
              (click)="povecajMesta()"
              [disabled]="brojMesta >= izabraniTermin.dostupnaMesta"
            >+</button>
          </div>
        </div>
        
        <div *ngIf="izabraniTermin" class="mt-4">
          <h4>Pregled rezervacije:</h4>
          <div class="card p-3 mb-3">
            <p><strong>Film:</strong> {{ film.title }}</p>
            <p><strong>Datum:</strong> {{ izabraniTermin.datum | date:'dd.MM.yyyy' }}</p>
            <p><strong>Vreme:</strong> {{ izabraniTermin.vreme }}</p>
            <p><strong>Sala:</strong> {{ izabraniTermin.sala }}</p>
            <p><strong>Broj mesta:</strong> {{ brojMesta }}</p>
            <p><strong>Ukupna cena:</strong> {{ brojMesta * izabraniTermin.cena }} RSD</p>
          </div>
          
          <button 
            class="btn btn-primary" 
            (click)="rezervisi()" 
            [disabled]="!izabraniTermin || brojMesta < 1 || brojMesta > izabraniTermin.dostupnaMesta"
          >
            Rezerviši
          </button>
        </div>
      </div>
      
      <!-- Uspešna rezervacija -->
      <div *ngIf="rezervacijaUspesna" class="alert alert-success">
        <h4 class="alert-heading">Rezervacija uspešna!</h4>
        <p>Vaša rezervacija za film "{{ film.title }}" je uspešno kreirana.</p>
        <p>Detalje rezervacije možete videti u sekciji "Moje rezervacije" u vašem profilu.</p>
        <hr>
        <button class="btn btn-outline-success" (click)="resetujFormu()">Nova rezervacija</button>
      </div>
    </div>
  `,
  styles: [`
    .rezervacija-container {
      padding: 20px;
      background-color: var(--karta-pozadina);
      border-radius: 8px;
      box-shadow: var(--senka);
    }
    
    .termini-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 15px;
      margin-top: 15px;
    }
    
    .termin-kartica {
      padding: 15px;
      border-radius: 8px;
      background-color: white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      cursor: pointer;
      transition: all 0.2s ease;
    }
    
    .termin-kartica:hover:not(.popunjen) {
      transform: translateY(-3px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    }
    
    .termin-kartica.izabran {
      border: 2px solid var(--primary-color);
      background-color: rgba(var(--primary-rgb), 0.05);
    }
    
    .termin-kartica.popunjen {
      opacity: 0.6;
      cursor: not-allowed;
    }
    
    .termin-datum {
      font-weight: bold;
      margin-bottom: 5px;
    }
    
    .termin-vreme {
      font-size: 1.2rem;
      color: var(--primary-color);
      margin-bottom: 5px;
    }
    
    .termin-sala {
      color: #666;
      margin-bottom: 5px;
    }
    
    .termin-mesta {
      font-size: 0.9rem;
      margin-bottom: 5px;
    }
    
    .termin-cena {
      font-weight: bold;
      font-size: 1.1rem;
    }
  `]
})
export class RezervacijaKomponenta implements OnInit {
  @Input() film!: Film;
  
  termini: TerminProjekcije[] = [];
  izabraniTermin: TerminProjekcije | null = null;
  brojMesta: number = 1;
  prijavljen: boolean = false;
  rezervacijaUspesna: boolean = false;
  
  constructor(
    private rezervacijaServis: RezervacijaServis,
    private autentifikacijaServis: AutentifikacijaServis
  ) {}
  
  ngOnInit(): void {
    this.prijavljen = this.autentifikacijaServis.daLiJePrijavljen();
    
    if (this.film && this.film.id) {
      this.dohvatiTermine();
    }
  }
  
  dohvatiTermine(): void {
    this.rezervacijaServis.dohvatiTermineZaFilm(this.film.id).subscribe({
      next: (termini) => {
        this.termini = termini.filter(t => t.dostupnaMesta > 0);
      },
      error: (err) => console.error('Greška pri dohvatanju termina:', err)
    });
  }
  
  izaberiTermin(termin: TerminProjekcije): void {
    if (termin.dostupnaMesta === 0) return;
    this.izabraniTermin = termin;
    this.brojMesta = 1;
  }
  
  povecajMesta(): void {
    if (this.izabraniTermin && this.brojMesta < this.izabraniTermin.dostupnaMesta) {
      this.brojMesta++;
    }
  }
  
  smanjiMesta(): void {
    if (this.brojMesta > 1) {
      this.brojMesta--;
    }
  }
  
  rezervisi(): void {
    if (!this.izabraniTermin) return;
    
    this.rezervacijaServis.kreirajRezervaciju({
      filmId: this.film.id,
      datum: this.izabraniTermin.datum,
      vreme: this.izabraniTermin.vreme,
      brojMesta: this.brojMesta,
      korisnikEmail: this.autentifikacijaServis.dohvatiKorisnika()?.email || ''
    }).subscribe({
      next: () => {
        this.rezervacijaUspesna = true;
      },
      error: (err) => console.error('Greška pri kreiranju rezervacije:', err)
    });
  }
  
  resetujFormu(): void {
    this.rezervacijaUspesna = false;
    this.izabraniTermin = null;
    this.brojMesta = 1;
    this.dohvatiTermine();
  }
}
