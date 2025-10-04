import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FilmServis } from '../../servisi/film.servis';
import { Film } from '../../modeli/film.interfejs';

@Component({
  selector: 'app-pocetna',
  standalone: true,
  imports: [CommonModule, RouterModule],
  styleUrls: ['./pocetna.styles.css'],
  template: `
    <div class="main-content">
      <!-- Hero section with background image and centered text -->
      <section class="hero-section">
        <div class="hero-background">
          <img src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80" alt="Cinema background">
          <div class="hero-overlay"></div>
        </div>
        
        <div class="container">
          <div class="hero-content">
            <div class="hero-brand">
              <i class="bi bi-film brand-icon"></i>
              <h1>Cineplexx2.0</h1>
            </div>
            
            <p class="hero-tagline">Vrhunsko bioskopsko iskustvo</p>
            
            <div class="hero-description">
              <p>Dobrodošli u najmoderniji bioskop sa najnovijim filmskim hitovima</p>
            </div>
            
            <div class="hero-buttons">
              <a routerLink="/filmovi" class="btn btn-primary btn-lg btn-icon">
                <span>Pogledaj repertoar</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
            
            <div class="movie-stats">
              <div class="stat">
                <span class="stat-number">{{ filmovi.length }}+</span>
                <span class="stat-label">Filmova</span>
              </div>
              
              <div class="stat-divider"></div>
              
              <div class="stat">
                <span class="stat-number">4K</span>
                <span class="stat-label">Kvalitet</span>
              </div>
              
              <div class="stat-divider"></div>
              
              <div class="stat">
                <span class="stat-number">24/7</span>
                <span class="stat-label">Online</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .main-content {
      min-height: 100vh;
    }
    
    /* Hero section */
    .hero-section {
      position: relative;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      color: var(--text-primary);
    }
    
    /* Background image */
    .hero-background {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: -1;
    }
    
    .hero-background img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .hero-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to bottom, rgba(15, 20, 28, 0.8), rgba(15, 20, 28, 0.95));
    }
    
    /* Content */
    .hero-content {
      text-align: center;
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem;
      animation: fadeIn 1s ease-out;
    }
    
    .hero-brand {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.5rem;
    }
    
    .hero-brand i {
      font-size: 3.5rem;
      color: var(--primary);
      margin-right: 1rem;
      filter: drop-shadow(var(--neon-glow));
    }
    
    .hero-brand h1 {
      font-family: 'Syne', sans-serif;
      font-size: 4.5rem;
      font-weight: 800;
      background: var(--bg-gradient-accent);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin: 0;
    }
    
    .hero-tagline {
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 2rem;
      color: var(--text-secondary);
      letter-spacing: 2px;
      text-transform: uppercase;
    }
    
    .hero-description {
      font-size: 1.2rem;
      margin-bottom: 3rem;
      color: var(--text-secondary);
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }
    
    .hero-buttons {
      margin-bottom: 4rem;
    }
    
    .btn-icon {
      padding-right: 3rem;
      position: relative;
    }
    
    .btn-icon i {
      position: absolute;
      right: 1.5rem;
      top: 50%;
      transform: translateY(-50%);
      transition: transform 0.3s ease;
    }
    
    .btn-icon:hover i {
      transform: translate(5px, -50%);
    }
    
    /* Stats */
    .movie-stats {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 1rem;
    }
    
    .stat {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    
    .stat-number {
      font-size: 2.5rem;
      font-weight: 700;
      color: var(--primary);
      line-height: 1;
    }
    
    .stat-label {
      font-size: 0.9rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .stat-divider {
      width: 1px;
      height: 40px;
      background: var(--glass-border);
    }
    
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    /* Responsive */
    @media (max-width: 768px) {
      .hero-brand h1 {
        font-size: 3rem;
      }
      
      .hero-tagline {
        font-size: 1.2rem;
      }
      
      .hero-description {
        font-size: 1rem;
      }
      
      .stat-number {
        font-size: 2rem;
      }
    }
  `]
})
export class PocetnaKomponenta implements OnInit {
  filmovi: Film[] = [];

  constructor(private filmServis: FilmServis) {}

  ngOnInit(): void {
    this.ucitajFilmove();
  }

  ucitajFilmove(): void {
    this.filmServis.dohvatiFilmove().subscribe({
      next: (filmovi) => {
        this.filmovi = filmovi;
      },
      error: (greska) => {
        console.error('Greška pri učitavanju filmova:', greska);
      }
    });
  }
}