import { Component, Input, OnInit, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RezervacijaServis } from '../../servisi/rezervacija.servis';
import { TerminProjekcije } from '../../modeli/rezervacija.interfejs';
import { Film } from '../../modeli/film.interfejs';
import { AutentifikacijaServis } from '../../servisi/autentifikacija.servis';

@Component({
  selector: 'app-rezervacija-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="rezervacija-overlay" *ngIf="prikaziDialog" (click)="zatvoriDialog($event)">
      <div class="rezervacija-dialog" (click)="zaustaviPropagaciju($event)">
        <div class="dialog-header">
          <h3>Rezervacija karte</h3>
          <button class="close-btn" (click)="zatvoriDialog()">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
        
        <div class="dialog-content">
          <div class="film-info">
            <h4>{{ film?.title }}</h4>
            <p>{{ film?.duration }} min | {{ film?.genre }}</p>
          </div>
          
          <div class="form-group">
            <label>Izaberite datum</label>
            <select [(ngModel)]="izabraniDatum" (change)="filtrirajTermine()" class="form-control">
              <option *ngFor="let datum of dostupniDatumi" [value]="datum">
                {{ prikaziDatum(datum) }}
              </option>
            </select>
          </div>
          
          <div class="form-group">
            <label>Izaberite termin</label>
            <div class="termini-grid">
              <div 
                *ngFor="let termin of filtriraniTermini" 
                class="termin-item"
                [class.disabled]="termin.dostupnaMesta === 0"
                [class.active]="termin === izabraniTermin"
                (click)="izaberiTermin(termin)">
                <div class="vreme">{{ termin.vreme }}</div>
                <div class="sala">{{ termin.sala }}</div>
                <div class="mesta">{{ termin.dostupnaMesta }}/{{ termin.ukupnoMesta }} mesta</div>
                <div class="cena">{{ termin.cena }} RSD</div>
              </div>
            </div>
          </div>
          
          <div class="form-group" *ngIf="izabraniTermin">
            <label>Broj karata</label>
            <div class="broj-karata-kontrola">
              <button 
                class="btn-kolicina" 
                [disabled]="brojKarata <= 1"
                (click)="promeniKolicinu(-1)">
                <i class="bi bi-dash"></i>
              </button>
              <span class="kolicina">{{ brojKarata }}</span>
              <button 
                class="btn-kolicina" 
                [disabled]="brojKarata >= izabraniTermin.dostupnaMesta"
                (click)="promeniKolicinu(1)">
                <i class="bi bi-plus"></i>
              </button>
            </div>
          </div>
          
          <div class="ukupno" *ngIf="izabraniTermin">
            <div class="ukupno-label">Ukupno:</div>
            <div class="ukupno-cena">{{ izabraniTermin.cena * brojKarata }} RSD</div>
          </div>
        </div>
        
        <div class="dialog-footer">
          <button class="cancel-btn" (click)="zatvoriDialog()">Odustani</button>
          <button 
            class="confirm-btn" 
            [disabled]="!izabraniTermin || brojKarata <= 0"
            (click)="potvrdiRezervaciju()">
            Rezerviši
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .rezervacija-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(15, 20, 28, 0.8);
      backdrop-filter: blur(5px);
      -webkit-backdrop-filter: blur(5px);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: fadeIn 0.3s ease-out;
    }
    
    .rezervacija-dialog {
      background: var(--bg-card);
      border-radius: var(--radius-lg);
      width: 90%;
      max-width: 500px;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: var(--shadow-lg);
      border: 1px solid var(--glass-border);
      animation: slideUp 0.4s ease-out;
    }
    
    .dialog-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem;
      border-bottom: 1px solid var(--glass-border);
    }
    
    .dialog-header h3 {
      margin: 0;
      color: var(--text-primary);
      font-weight: 600;
    }
    
    .close-btn {
      background: transparent;
      border: none;
      color: var(--text-muted);
      font-size: 1.2rem;
      cursor: pointer;
      transition: var(--transition-fast);
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
    }
    
    .close-btn:hover {
      color: var(--text-primary);
      background: var(--glass-bg);
    }
    
    .dialog-content {
      padding: 1.5rem;
    }
    
    .film-info {
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--glass-border);
    }
    
    .film-info h4 {
      margin: 0 0 0.5rem;
      color: var(--text-primary);
      font-weight: 600;
    }
    
    .film-info p {
      margin: 0;
      color: var(--text-secondary);
      font-size: 0.9rem;
    }
    
    .form-group {
      margin-bottom: 1.5rem;
    }
    
    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      color: var(--text-secondary);
      font-weight: 500;
    }
    
    .form-control {
      width: 100%;
      padding: 0.75rem 1rem;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-md);
      color: var(--text-primary);
      font-size: 1rem;
      transition: var(--transition-normal);
    }
    
    .form-control:focus {
      outline: none;
      border-color: var(--primary);
      box-shadow: 0 0 0 2px rgba(108, 99, 255, 0.2);
    }
    
    .termini-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 1rem;
      margin-top: 0.5rem;
    }
    
    .termin-item {
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-md);
      padding: 1rem;
      cursor: pointer;
      transition: var(--transition-normal);
      text-align: center;
    }
    
    .termin-item:hover:not(.disabled) {
      transform: translateY(-3px);
      border-color: var(--primary);
      box-shadow: var(--shadow-sm);
    }
    
    .termin-item.active {
      background: var(--primary);
      border-color: var(--primary);
      color: white;
      box-shadow: var(--shadow-glow);
    }
    
    .termin-item.disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    
    .vreme {
      font-size: 1.1rem;
      font-weight: 600;
      margin-bottom: 0.3rem;
    }
    
    .sala {
      font-size: 0.8rem;
      opacity: 0.8;
      margin-bottom: 0.5rem;
    }
    
    .mesta {
      font-size: 0.8rem;
      margin-bottom: 0.5rem;
    }
    
    .cena {
      font-weight: 600;
    }
    
    .broj-karata-kontrola {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      margin-top: 0.5rem;
    }
    
    .btn-kolicina {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      color: var(--text-primary);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: var(--transition-normal);
    }
    
    .btn-kolicina:hover:not(:disabled) {
      background: var(--primary);
      color: white;
      border-color: var(--primary);
    }
    
    .btn-kolicina:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    
    .kolicina {
      font-size: 1.2rem;
      font-weight: 600;
      min-width: 2rem;
      text-align: center;
    }
    
    .ukupno {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      background: var(--glass-bg);
      border-radius: var(--radius-md);
      margin-top: 1rem;
    }
    
    .ukupno-label {
      font-weight: 500;
    }
    
    .ukupno-cena {
      font-size: 1.2rem;
      font-weight: 700;
      color: var(--primary);
    }
    
    .dialog-footer {
      padding: 1.5rem;
      border-top: 1px solid var(--glass-border);
      display: flex;
      justify-content: flex-end;
      gap: 1rem;
    }
    
    .cancel-btn {
      padding: 0.75rem 1.5rem;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-md);
      color: var(--text-secondary);
      font-weight: 500;
      cursor: pointer;
      transition: var(--transition-normal);
    }
    
    .cancel-btn:hover {
      background: rgba(255, 255, 255, 0.1);
    }
    
    .confirm-btn {
      padding: 0.75rem 1.5rem;
      background: var(--primary);
      border: none;
      border-radius: var(--radius-md);
      color: white;
      font-weight: 500;
      cursor: pointer;
      transition: var(--transition-normal);
    }
    
    .confirm-btn:hover:not(:disabled) {
      background: var(--primary-dark);
      transform: translateY(-2px);
      box-shadow: var(--shadow-glow);
    }
    
    .confirm-btn:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }
    
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    @keyframes slideUp {
      from { transform: translateY(30px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    
    @media (max-width: 576px) {
      .termini-grid {
        grid-template-columns: 1fr 1fr;
      }
    }
  `]
})
export class RezervacijaDialogKomponenta implements OnInit, OnChanges {
  @Input() film: Film | null = null;
  @Input() prikaziDialog = false;
  @Output() zatvori = new EventEmitter<void>();
  
  termini: TerminProjekcije[] = [];
  filtriraniTermini: TerminProjekcije[] = [];
  dostupniDatumi: string[] = [];
  izabraniDatum: string = '';
  izabraniTermin: TerminProjekcije | null = null;
  brojKarata: number = 1;
  
  constructor(
    private rezervacijaServis: RezervacijaServis,
    private autentifikacijaServis: AutentifikacijaServis
  ) {}
  
  ngOnInit(): void {
    console.log('Inicijalizacija dijaloga za rezervaciju');
    if (this.film) {
      this.ucitajTermine();
    }
  }
  
  ngOnChanges(changes: SimpleChanges): void {
    console.log('Promene u dijalogu za rezervaciju', changes);
    
    if (changes['prikaziDialog'] && changes['prikaziDialog'].currentValue === true) {
      console.log('Dijalog je otvoren');
      if (this.film) {
        this.ucitajTermine();
      }
    }
    
    if (changes['film'] && changes['film'].currentValue && this.prikaziDialog) {
      console.log('Film je promenjen, učitavam termine');
      this.ucitajTermine();
    }
  }
  
  ucitajTermine(): void {
    if (!this.film) return;
    
    this.rezervacijaServis.dohvatiTermineZaFilm(this.film.id).subscribe(termini => {
      this.termini = termini;
      
      // Izdvoji jedinstvene datume
      const datumi = new Set<string>();
      termini.forEach(t => datumi.add(t.datum));
      this.dostupniDatumi = Array.from(datumi).sort();
      
      // Postavi prvi datum kao izabrani
      if (this.dostupniDatumi.length > 0) {
        this.izabraniDatum = this.dostupniDatumi[0];
        this.filtrirajTermine();
      }
    });
  }
  
  filtrirajTermine(): void {
    if (!this.izabraniDatum) return;
    
    this.filtriraniTermini = this.termini.filter(t => t.datum === this.izabraniDatum);
    this.izabraniTermin = null;
  }
  
  izaberiTermin(termin: TerminProjekcije): void {
    if (termin.dostupnaMesta === 0) return;
    this.izabraniTermin = termin;
    this.brojKarata = 1;
  }
  
  promeniKolicinu(delta: number): void {
    if (!this.izabraniTermin) return;
    
    const novaKolicina = this.brojKarata + delta;
    if (novaKolicina >= 1 && novaKolicina <= this.izabraniTermin.dostupnaMesta) {
      this.brojKarata = novaKolicina;
    }
  }
  
  potvrdiRezervaciju(): void {
    if (!this.film || !this.izabraniTermin) return;
    
    const korisnik = this.autentifikacijaServis.dohvatiKorisnika();
    if (!korisnik || !korisnik.email) {
      alert('Morate biti prijavljeni da biste rezervisali kartu.');
      return;
    }
    
    this.rezervacijaServis.kreirajRezervaciju({
      filmId: this.film.id,
      datum: this.izabraniDatum,
      vreme: this.izabraniTermin.vreme,
      brojMesta: this.brojKarata,
      korisnikEmail: korisnik.email
    }).subscribe({
      next: () => {
        alert('Rezervacija je uspešno kreirana!');
        this.zatvoriDialog();
      },
      error: (err) => {
        console.error('Greška pri kreiranju rezervacije:', err);
        alert('Došlo je do greške pri kreiranju rezervacije.');
      }
    });
  }
  
  prikaziDatum(datumStr: string): string {
    const datum = new Date(datumStr);
    return datum.toLocaleDateString('sr-RS', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    });
  }
  
  zatvoriDialog(event?: Event): void {
    console.log('Zatvaranje dijaloga');
    
    if (event) {
      const target = event.target as HTMLElement;
      if (!target.closest('.rezervacija-dialog')) {
        this.prikaziDialog = false;
        this.zatvori.emit();
      }
    } else {
      this.prikaziDialog = false;
      this.zatvori.emit();
    }
  }
  
  zaustaviPropagaciju(event: Event): void {
    event.stopPropagation();
  }
}
