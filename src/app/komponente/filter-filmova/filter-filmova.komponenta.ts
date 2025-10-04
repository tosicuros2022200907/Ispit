import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilmServis } from '../../servisi/film.servis';
import { Film } from '../../modeli/film.interfejs';

@Component({
  selector: 'app-filter-filmova',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="filter-container">
      <!-- Search bar -->
      <div class="search-wrapper">
        <div class="search-input-container">
          <i class="bi bi-search search-icon"></i>
          <input 
            type="text" 
            class="search-input" 
            placeholder="Pretraži filmove..."
            [(ngModel)]="terminPretrage"
            (input)="promenaTerminaPretrage()">
          <button *ngIf="terminPretrage" class="clear-search" (click)="ocistiPretragu()">
            <i class="bi bi-x"></i>
          </button>
        </div>
      </div>
      
      <!-- Filter tabs -->
      <div class="filter-tabs">
        <button 
          class="filter-tab" 
          [class.active]="activeTab === 'ratings'"
          (click)="activeTab = 'ratings'">
          <i class="bi bi-star"></i> Ocene
        </button>
        <button 
          class="filter-tab" 
          [class.active]="activeTab === 'genres'"
          (click)="activeTab = 'genres'">
          <i class="bi bi-tags"></i> Žanrovi
        </button>
        <button 
          class="filter-tab" 
          [class.active]="activeTab === 'years'"
          (click)="activeTab = 'years'">
          <i class="bi bi-calendar3"></i> Godine
        </button>
        <button 
          class="filter-tab" 
          [class.active]="activeTab === 'people'"
          (click)="activeTab = 'people'">
          <i class="bi bi-people"></i> Ljudi
        </button>
      </div>
      
      <!-- Filter content -->
      <div class="filter-content">
        <!-- Ratings filter -->
        <div *ngIf="activeTab === 'ratings'" class="filter-panel ratings-panel">
          <div class="rating-buttons">
            <button 
              class="rating-btn"
              [class.active]="izabranaOcena === 0"
              (click)="filtrirajPoOceni(0)">
              <span>Sve</span>
            </button>
            <button 
              *ngFor="let ocena of ocene"
              class="rating-btn"
              [class.active]="izabranaOcena === ocena"
              (click)="filtrirajPoOceni(ocena)">
              <span>{{ ocena }}</span>
              <i class="bi bi-star-fill"></i>
            </button>
          </div>
        </div>
        
        <!-- Genres filter -->
        <div *ngIf="activeTab === 'genres'" class="filter-panel genres-panel">
          <div class="genre-chips">
            <div 
              *ngFor="let zanr of dostupniZanrovi" 
              class="genre-chip" 
              [class.active]="izabraniZanrovi.includes(zanr)"
              (click)="toggleZanr(zanr)">
              <span>{{ zanr }}</span>
            </div>
          </div>
        </div>
        
        <!-- Years filter -->
        <div *ngIf="activeTab === 'years'" class="filter-panel years-panel">
          <div class="year-range">
            <div class="year-select">
              <label>Od godine</label>
              <select [(ngModel)]="godinaOd" (change)="promenaGodina()">
                <option [value]="0">Sve</option>
                <option *ngFor="let godina of dostupneGodine" [value]="godina">{{ godina }}</option>
              </select>
            </div>
            <div class="year-select">
              <label>Do godine</label>
              <select [(ngModel)]="godinaDo" (change)="promenaGodina()">
                <option [value]="0">Sve</option>
                <option *ngFor="let godina of dostupneGodine" [value]="godina">{{ godina }}</option>
              </select>
            </div>
          </div>
        </div>
        
        <!-- People filter -->
        <div *ngIf="activeTab === 'people'" class="filter-panel people-panel">
          <div class="people-selects">
            <div class="people-select">
              <label>Režiser</label>
              <select [(ngModel)]="izabraniReziser" (change)="promenaRezisera()">
                <option [value]="''">Svi režiseri</option>
                <option *ngFor="let reziser of dostupniReziseri" [value]="reziser">{{ reziser }}</option>
              </select>
            </div>
            <div class="people-select">
              <label>Glumac</label>
              <select [(ngModel)]="izabraniGlumac" (change)="promenaGlumca()">
                <option [value]="''">Svi glumci</option>
                <option *ngFor="let glumac of dostupniGlumci" [value]="glumac">{{ glumac }}</option>
              </select>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Active filters -->
      <div *ngIf="imaAktivneFiltere()" class="active-filters">
        <div class="active-filters-header">
          <h6>Aktivni filteri</h6>
          <button class="reset-btn" (click)="resetujSveFiltere()">
            <i class="bi bi-arrow-counterclockwise"></i> Resetuj sve
          </button>
        </div>
        <div class="filter-tags">
          <div *ngIf="terminPretrage" class="filter-tag">
            <span>Pretraga: {{ terminPretrage }}</span>
            <button (click)="ocistiPretragu()"><i class="bi bi-x"></i></button>
          </div>
          <div *ngIf="izabranaOcena > 0" class="filter-tag">
            <span>Ocena: {{ izabranaOcena }} <i class="bi bi-star-fill"></i></span>
            <button (click)="ocistiOcenu()"><i class="bi bi-x"></i></button>
          </div>
          <div *ngFor="let zanr of izabraniZanrovi" class="filter-tag">
            <span>Žanr: {{ zanr }}</span>
            <button (click)="ukloniZanr(zanr)"><i class="bi bi-x"></i></button>
          </div>
          <div *ngIf="godinaOd > 0 || godinaDo > 0" class="filter-tag">
            <span>Godine: {{ godinaOd || 'Sve' }} - {{ godinaDo || 'Sve' }}</span>
            <button (click)="ocistiGodine()"><i class="bi bi-x"></i></button>
          </div>
          <div *ngIf="izabraniReziser" class="filter-tag">
            <span>Režiser: {{ izabraniReziser }}</span>
            <button (click)="ocistiRezisera()"><i class="bi bi-x"></i></button>
          </div>
          <div *ngIf="izabraniGlumac" class="filter-tag">
            <span>Glumac: {{ izabraniGlumac }}</span>
            <button (click)="ocistiGlumca()"><i class="bi bi-x"></i></button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .filter-container {
      background: var(--bg-card);
      border-radius: var(--radius-lg);
      padding: 1.5rem;
      margin-bottom: 2rem;
      box-shadow: var(--shadow-md);
      border: 1px solid var(--glass-border);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    
    /* Search bar */
    .search-wrapper {
      margin-bottom: 1.5rem;
    }
    
    .search-input-container {
      position: relative;
      max-width: 800px;
      margin: 0 auto;
    }
    
    .search-icon {
      position: absolute;
      left: 1.2rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
      font-size: 1.2rem;
    }
    
    .search-input {
      width: 100%;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-full);
      padding: 1rem 3rem 1rem 3rem;
      color: var(--text-primary);
      font-size: 1rem;
      transition: var(--transition-normal);
    }
    
    .search-input:focus {
      outline: none;
      border-color: var(--primary);
      box-shadow: var(--shadow-glow);
    }
    
    .search-input::placeholder {
      color: var(--text-muted);
    }
    
    .clear-search {
      position: absolute;
      right: 1rem;
      top: 50%;
      transform: translateY(-50%);
      background: transparent;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      font-size: 1.2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.25rem;
      border-radius: 50%;
      transition: var(--transition-fast);
    }
    
    .clear-search:hover {
      color: var(--text-primary);
      background: rgba(255, 255, 255, 0.1);
    }
    
    /* Filter tabs */
    .filter-tabs {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
      overflow-x: auto;
      padding-bottom: 0.5rem;
      scrollbar-width: thin;
    }
    
    .filter-tabs::-webkit-scrollbar {
      height: 4px;
    }
    
    .filter-tabs::-webkit-scrollbar-thumb {
      background: var(--glass-border);
      border-radius: var(--radius-full);
    }
    
    .filter-tab {
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-full);
      padding: 0.6rem 1.2rem;
      color: var(--text-secondary);
      font-size: 0.9rem;
      font-weight: 500;
      white-space: nowrap;
      transition: var(--transition-normal);
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .filter-tab i {
      font-size: 1rem;
    }
    
    .filter-tab:hover {
      background: rgba(255, 255, 255, 0.08);
      transform: translateY(-2px);
    }
    
    .filter-tab.active {
      background: var(--primary);
      color: white;
      border-color: var(--primary);
      box-shadow: var(--shadow-glow);
    }
    
    /* Filter content */
    .filter-content {
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-md);
      padding: 1.5rem;
      margin-bottom: 1.5rem;
    }
    
    /* Ratings panel */
    .rating-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      justify-content: center;
    }
    
    .rating-btn {
      background: var(--bg-darker);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-full);
      padding: 0.5rem 1rem;
      color: var(--text-secondary);
      font-weight: 500;
      transition: var(--transition-normal);
      display: flex;
      align-items: center;
      gap: 0.4rem;
    }
    
    .rating-btn i {
      color: var(--warning);
      font-size: 0.8rem;
    }
    
    .rating-btn:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-sm);
    }
    
    .rating-btn.active {
      background: var(--primary);
      color: white;
      border-color: var(--primary);
      box-shadow: var(--shadow-glow);
    }
    
    .rating-btn.active i {
      color: white;
    }
    
    /* Genres panel */
    .genre-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      justify-content: center;
    }
    
    .genre-chip {
      background: var(--bg-darker);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-full);
      padding: 0.5rem 1.2rem;
      color: var(--text-secondary);
      font-size: 0.9rem;
      cursor: pointer;
      transition: var(--transition-normal);
    }
    
    .genre-chip:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-sm);
    }
    
    .genre-chip.active {
      background: var(--primary);
      color: white;
      border-color: var(--primary);
      box-shadow: var(--shadow-glow);
    }
    
    /* Years panel */
    .year-range {
      display: flex;
      gap: 1.5rem;
      justify-content: center;
      flex-wrap: wrap;
    }
    
    .year-select, .people-select {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      min-width: 200px;
    }
    
    .year-select label, .people-select label {
      color: var(--text-secondary);
      font-size: 0.9rem;
      font-weight: 500;
    }
    
    .year-select select, .people-select select {
      background: var(--bg-darker);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-md);
      padding: 0.6rem 1rem;
      color: var(--text-primary);
      transition: var(--transition-normal);
    }
    
    .year-select select:focus, .people-select select:focus {
      outline: none;
      border-color: var(--primary);
      box-shadow: var(--shadow-glow);
    }
    
    /* People panel */
    .people-selects {
      display: flex;
      gap: 1.5rem;
      justify-content: center;
      flex-wrap: wrap;
    }
    
    /* Active filters */
    .active-filters {
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-md);
      padding: 1.2rem;
    }
    
    .active-filters-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }
    
    .active-filters-header h6 {
      color: var(--text-primary);
      font-weight: 600;
      margin: 0;
    }
    
    .reset-btn {
      background: transparent;
      border: none;
      color: var(--accent);
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      gap: 0.4rem;
      transition: var(--transition-fast);
    }
    
    .reset-btn:hover {
      color: var(--accent-dark);
      text-decoration: underline;
    }
    
    .filter-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    
    .filter-tag {
      background: var(--primary-light);
      color: white;
      border-radius: var(--radius-full);
      padding: 0.4rem 0.6rem 0.4rem 1rem;
      font-size: 0.85rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .filter-tag button {
      background: rgba(255, 255, 255, 0.2);
      border: none;
      color: white;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      font-size: 0.8rem;
      transition: var(--transition-fast);
    }
    
    .filter-tag button:hover {
      background: rgba(255, 255, 255, 0.4);
    }
    
    /* Responsive */
    @media (max-width: 768px) {
      .filter-container {
        padding: 1rem;
      }
      
      .filter-content {
        padding: 1rem;
      }
      
      .year-select, .people-select {
        min-width: 100%;
      }
    }
  `]
})
export class FilterFilmovaKomponenta implements OnInit {
  @Output() promenaFiltera = new EventEmitter<{
    ocena: number, 
    pretraga: string,
    zanrovi: string[],
    godinaOd: number,
    godinaDo: number,
    reziser: string,
    glumac: string
  }>();
  
  // Osnovni filteri
  ocene = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];
  izabranaOcena = 0;
  terminPretrage = '';
  
  // Active tab
  activeTab = 'ratings';
  dostupniZanrovi: string[] = [];
  izabraniZanrovi: string[] = [];
  dostupneGodine: number[] = [];
  godinaOd = 0;
  godinaDo = 0;
  dostupniReziseri: string[] = [];
  izabraniReziser = '';
  dostupniGlumci: string[] = [];
  izabraniGlumac = '';
  
  constructor(private filmServis: FilmServis) {}
  
  ngOnInit(): void {
    this.ucitajDostupneFiltere();
  }
  
  // Učitavanje dostupnih opcija za filtere
  private ucitajDostupneFiltere(): void {
    this.filmServis.dohvatiFilmove().subscribe((filmovi: Film[]) => {
      // Izdvajanje jedinstvenih žanrova
      const zanrovi = new Set<string>();
      filmovi.forEach((film: Film) => {
        if (film.zanrovi) {
          film.zanrovi.forEach((zanr: string) => zanrovi.add(zanr));
        }
      });
      this.dostupniZanrovi = Array.from(zanrovi).sort();
      
      // Izdvajanje jedinstvenih godina
      const godine = new Set<number>();
      filmovi.forEach((film: Film) => {
        if (film.godina) {
          godine.add(film.godina);
        }
      });
      this.dostupneGodine = Array.from(godine).sort((a, b) => b - a); // Sortiranje od najnovije
      
      // Izdvajanje jedinstvenih režisera
      const reziseri = new Set<string>();
      filmovi.forEach((film: Film) => {
        if (film.reziser) {
          reziseri.add(film.reziser);
        }
      });
      this.dostupniReziseri = Array.from(reziseri).sort();
      
      // Izdvajanje jedinstvenih glumaca
      const glumci = new Set<string>();
      filmovi.forEach((film: Film) => {
        if (film.glumci) {
          film.glumci.forEach((glumac: string) => glumci.add(glumac));
        }
      });
      this.dostupniGlumci = Array.from(glumci).sort();
    });
  }
  
  // Metode za filtriranje
  filtrirajPoOceni(ocena: number): void {
    this.izabranaOcena = ocena;
    this.emitovatFilter();
  }

  promenaTerminaPretrage(): void {
    this.emitovatFilter();
  }
  
  toggleZanr(zanr: string): void {
    const index = this.izabraniZanrovi.indexOf(zanr);
    if (index === -1) {
      this.izabraniZanrovi.push(zanr);
    } else {
      this.izabraniZanrovi.splice(index, 1);
    }
    this.emitovatFilter();
  }
  
  promenaGodina(): void {
    this.emitovatFilter();
  }
  
  promenaRezisera(): void {
    this.emitovatFilter();
  }
  
  promenaGlumca(): void {
    this.emitovatFilter();
  }
  
  // Metode za čišćenje filtera
  ocistiPretragu(): void {
    this.terminPretrage = '';
    this.emitovatFilter();
  }
  
  ocistiOcenu(): void {
    this.izabranaOcena = 0;
    this.emitovatFilter();
  }
  
  ukloniZanr(zanr: string): void {
    const index = this.izabraniZanrovi.indexOf(zanr);
    if (index !== -1) {
      this.izabraniZanrovi.splice(index, 1);
      this.emitovatFilter();
    }
  }
  
  ocistiGodine(): void {
    this.godinaOd = 0;
    this.godinaDo = 0;
    this.emitovatFilter();
  }
  
  ocistiRezisera(): void {
    this.izabraniReziser = '';
    this.emitovatFilter();
  }
  
  ocistiGlumca(): void {
    this.izabraniGlumac = '';
    this.emitovatFilter();
  }
  
  resetujSveFiltere(): void {
    this.terminPretrage = '';
    this.izabranaOcena = 0;
    this.izabraniZanrovi = [];
    this.godinaOd = 0;
    this.godinaDo = 0;
    this.izabraniReziser = '';
    this.izabraniGlumac = '';
    this.emitovatFilter();
  }
  
  // Provera da li ima aktivnih filtera
  imaAktivneFiltere(): boolean {
    return this.terminPretrage !== '' || 
           this.izabranaOcena > 0 || 
           this.izabraniZanrovi.length > 0 || 
           this.godinaOd > 0 || 
           this.godinaDo > 0 || 
           this.izabraniReziser !== '' || 
           this.izabraniGlumac !== '';
  }

  private emitovatFilter(): void {
    this.promenaFiltera.emit({
      ocena: this.izabranaOcena,
      pretraga: this.terminPretrage,
      zanrovi: this.izabraniZanrovi,
      godinaOd: this.godinaOd,
      godinaDo: this.godinaDo,
      reziser: this.izabraniReziser,
      glumac: this.izabraniGlumac
    });
  }
}