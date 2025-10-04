import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AutentifikacijaServis } from '../../servisi/autentifikacija.servis';
import { Korisnik } from '../../modeli/film.interfejs';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container" style="padding-top: 90px;">
      <div class="row">
        <div class="col-lg-10 mx-auto">
          <!-- Profil header -->
          <div class="karta mb-4">
            <div class="karta-telo p-4">
              <div class="row align-items-center">
                <div class="col-md-3 text-center">
                  <div class="avatar-container mb-3 mb-md-0">
                    <div class="avatar">
                      <i class="bi bi-person-circle"></i>
                    </div>
                  </div>
                </div>
                <div class="col-md-9">
                  <h2 class="mb-1">Korisnik</h2>
                  <p class="text-muted mb-2">{{ prikaziEmail() }}</p>
                  <p class="mb-3">
                    <span class="badge bg-primary me-2">Premium član</span>
                    <span class="badge bg-success">Aktivan od {{ datumRegistracije }}</span>
                  </p>
                  <div class="d-flex flex-wrap gap-2">
                    <button class="btn btn-outline-primary btn-sm">
                      <i class="bi bi-pencil"></i> Izmeni profil
                    </button>
                    <button class="btn btn-outline-secondary btn-sm">
                      <i class="bi bi-shield-lock"></i> Promeni lozinku
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Statistika -->
          <div class="row mb-4">
            <div class="col-md-4 mb-3 mb-md-0">
              <div class="karta h-100">
                <div class="karta-telo p-4 text-center">
                  <div class="stat-icon mb-3">
                    <i class="bi bi-bookmark-heart-fill"></i>
                  </div>
                  <h3 class="stat-value">{{ brojSacuvanihFilmova }}</h3>
                  <p class="stat-label">Sačuvanih filmova</p>
                </div>
              </div>
            </div>
            <div class="col-md-4 mb-3 mb-md-0">
              <div class="karta h-100">
                <div class="karta-telo p-4 text-center">
                  <div class="stat-icon mb-3">
                    <i class="bi bi-star-fill"></i>
                  </div>
                  <h3 class="stat-value">{{ brojOcenjenihFilmova }}</h3>
                  <p class="stat-label">Ocenjenih filmova</p>
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="karta h-100">
                <div class="karta-telo p-4 text-center">
                  <div class="stat-icon mb-3">
                    <i class="bi bi-clock-history"></i>
                  </div>
                  <h3 class="stat-value">{{ ukupnoSatiGledanja }}</h3>
                  <p class="stat-label">Sati gledanja</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Omiljeni žanrovi -->
          <div class="karta mb-4">
            <div class="karta-telo p-4">
              <h4 class="mb-3">Omiljeni žanrovi</h4>
              <div class="row">
                <div class="col-md-8">
                  <div class="genre-bars">
                    <div class="genre-bar-container mb-3" *ngFor="let zanr of omiljeniZanrovi">
                      <div class="d-flex justify-content-between mb-1">
                        <span>{{ zanr.naziv }}</span>
                        <span>{{ zanr.procenat }}%</span>
                      </div>
                      <div class="progress">
                        <div 
                          class="progress-bar" 
                          [style.width.%]="zanr.procenat"
                          [style.background]="zanr.boja">
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-md-4">
                  <div class="genre-pie">
                    <!-- Placeholder for future pie chart -->
                    <div class="pie-placeholder">
                      <i class="bi bi-pie-chart-fill"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Nedavna aktivnost -->
          <div class="karta">
            <div class="karta-telo p-4">
              <h4 class="mb-3">Nedavna aktivnost</h4>
              <div class="timeline">
                <div class="timeline-item" *ngFor="let aktivnost of nedavneAktivnosti">
                  <div class="timeline-icon" [ngClass]="aktivnost.ikonaKlasa">
                    <i [class]="'bi bi-' + aktivnost.ikona"></i>
                  </div>
                  <div class="timeline-content">
                    <p class="mb-1">{{ aktivnost.opis }}</p>
                    <small class="text-muted">{{ aktivnost.vreme }}</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .avatar-container {
      display: flex;
      justify-content: center;
    }
    
    .avatar {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: linear-gradient(45deg, #ff4081, #7c4dff);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 25px rgba(124, 77, 255, 0.3);
      border: 3px solid rgba(255, 255, 255, 0.2);
    }
    
    .avatar i {
      font-size: 4rem;
      color: white;
    }
    
    .stat-icon {
      font-size: 2.5rem;
      color: #ff4081;
      background: rgba(255, 64, 129, 0.1);
      width: 70px;
      height: 70px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto;
    }
    
    .stat-value {
      font-size: 2rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
      background: linear-gradient(45deg, #ff4081, #7c4dff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    .stat-label {
      color: #aaa;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 0;
    }
    
    .progress {
      height: 8px;
      background-color: rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      overflow: hidden;
    }
    
    .progress-bar {
      border-radius: 20px;
    }
    
    .pie-placeholder {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.05);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto;
    }
    
    .pie-placeholder i {
      font-size: 3rem;
      color: #7c4dff;
    }
    
    .timeline {
      position: relative;
      padding-left: 30px;
    }
    
    .timeline::before {
      content: '';
      position: absolute;
      left: 10px;
      top: 0;
      height: 100%;
      width: 2px;
      background: rgba(255, 255, 255, 0.1);
    }
    
    .timeline-item {
      position: relative;
      padding-bottom: 25px;
    }
    
    .timeline-icon {
      position: absolute;
      left: -30px;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: #ff4081;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 0.8rem;
    }
    
    .timeline-icon.saved {
      background: #7c4dff;
    }
    
    .timeline-icon.rated {
      background: #ff9800;
    }
    
    .timeline-icon.watched {
      background: #4caf50;
    }
    
    .timeline-content {
      padding-left: 10px;
    }
  `]
})
export class ProfilKomponenta implements OnInit, OnDestroy {
  korisnik: Korisnik | null = null;
  datumRegistracije: string = '15.08.2025';
  brojSacuvanihFilmova: number = 3;
  brojOcenjenihFilmova: number = 12;
  ukupnoSatiGledanja: number = 48;
  
  omiljeniZanrovi = [
    { naziv: 'Akcija', procenat: 35, boja: 'linear-gradient(45deg, #ff4081, #ff6e9c)' },
    { naziv: 'Naučna fantastika', procenat: 25, boja: 'linear-gradient(45deg, #7c4dff, #9d7dff)' },
    { naziv: 'Drama', procenat: 20, boja: 'linear-gradient(45deg, #00bcd4, #4dd0e1)' },
    { naziv: 'Komedija', procenat: 15, boja: 'linear-gradient(45deg, #ff9800, #ffb74d)' },
    { naziv: 'Horor', procenat: 5, boja: 'linear-gradient(45deg, #f44336, #ef5350)' }
  ];
  
  nedavneAktivnosti = [
    { 
      ikona: 'bookmark-heart', 
      ikonaKlasa: 'saved', 
      opis: 'Sačuvali ste film "Inception" u vašu kolekciju', 
      vreme: 'Danas, 13:45' 
    },
    { 
      ikona: 'star', 
      ikonaKlasa: 'rated', 
      opis: 'Ocenili ste film "The Dark Knight" sa 5 zvezdica', 
      vreme: 'Juče, 20:30' 
    },
    { 
      ikona: 'film', 
      ikonaKlasa: 'watched', 
      opis: 'Gledali ste film "Interstellar"', 
      vreme: 'Pre 2 dana' 
    },
    { 
      ikona: 'bookmark-heart', 
      ikonaKlasa: 'saved', 
      opis: 'Sačuvali ste film "Dune" u vašu kolekciju', 
      vreme: 'Pre 3 dana' 
    }
  ];
  
  private pretplata: Subscription = new Subscription();

  constructor(
    private autentifikacijaServis: AutentifikacijaServis,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.pretplata.add(
      this.autentifikacijaServis.dohvatiKorisnika$().subscribe(korisnik => {
        this.korisnik = korisnik;
        if (!this.korisnik) {
          this.router.navigate(['/prijava']);
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.pretplata.unsubscribe();
  }
  
  prikaziEmail(): string {
    return this.korisnik ? this.korisnik.email : '';
  }
}
