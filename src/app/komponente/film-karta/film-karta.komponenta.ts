import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Film } from '../../modeli/film.interfejs';
import { FilmServis } from '../../servisi/film.servis';
import { AutentifikacijaServis } from '../../servisi/autentifikacija.servis';

@Component({
  selector: 'app-film-karta',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="movie-card-container">
      <div class="movie-card" [routerLink]="['/film', film.id]">
        <!-- Hover effects layer -->
        <div class="hover-effects"></div>
        
        <!-- Background image with overlay -->
        <div class="movie-bg">
          <img [src]="proverenaSlika" [alt]="film.title" loading="lazy">
          <div class="bg-overlay"></div>
        </div>
        
        <!-- Neon border effect -->
        <div class="neon-border"></div>
        
        <!-- Glass panel with movie info -->
        <div class="glass-panel">
          <!-- Top badges -->
          <div class="badges">
            <div class="year-badge">{{ film.year }}</div>
            <div class="genre-badge">{{ film.genre }}</div>
            <div class="vip-badge" *ngIf="film.year >= 2024">
              <i class="bi bi-stars"></i>
              <span>PREMIUM</span>
            </div>
          </div>
          
          <!-- Movie title with glow effect -->
          <h3 class="movie-title">{{ film.title }}</h3>
          
          <!-- Rating display -->
          <div class="rating-container">
            <div class="rating-bar">
              <div class="rating-fill" [style.width.%]="film.rating * 10"></div>
            </div>
            <div class="rating-number">{{ film.rating.toFixed(1) }}<span>/10</span></div>
          </div>
          
          <!-- Movie stats with icons -->
          <div class="movie-stats">
            <div class="stat" *ngIf="film.duration">
              <i class="bi bi-clock"></i>
              <span>{{ film.duration }} min</span>
            </div>
            <div class="stat" *ngIf="film.ratingCount">
              <i class="bi bi-people"></i>
              <span>{{ film.ratingCount }}</span>
            </div>
            <div class="stat" *ngIf="film.commentCount">
              <i class="bi bi-chat-text"></i>
              <span>{{ film.commentCount }}</span>
            </div>
          </div>
          
          <!-- Action buttons -->
          <div class="action-buttons">
            <button class="btn-circle btn-glass info-btn" title="Više informacija">
              <i class="bi bi-info"></i>
              <span class="btn-tooltip">Info</span>
            </button>
            <button 
              *ngIf="prijavljen" 
              class="btn-circle" 
              [class.btn-saved]="filmSacuvan"
              [class.btn-save]="!filmSacuvan"
              (click)="promeniStanjeSacuvano($event)"
              [title]="filmSacuvan ? 'Ukloni iz sačuvanih' : 'Sačuvaj film'">
              <i class="bi" [ngClass]="filmSacuvan ? 'bi-bookmark-check' : 'bi-bookmark-plus'"></i>
              <span class="btn-tooltip">{{ filmSacuvan ? 'Sačuvano' : 'Sačuvaj' }}</span>
            </button>
            <button class="btn-circle btn-play" title="Gledaj trailer">
              <i class="bi bi-play-fill"></i>
              <span class="btn-tooltip">Trailer</span>
            </button>
          </div>
          
          <!-- Bottom indicator -->
          <div class="bottom-indicator" *ngIf="filmSacuvan">
            <div class="indicator-dot"></div>
            <span>Sačuvano</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Main container with 3D perspective */
    .movie-card-container {
      height: 100%;
      perspective: 1500px;
      padding: 10px;
    }
    
    /* Movie card with glass morphism */
    .movie-card {
      position: relative;
      height: 100%;
      min-height: 380px;
      border-radius: var(--radius-lg);
      overflow: hidden;
      transform-style: preserve-3d;
      transition: var(--transition-normal);
      box-shadow: var(--shadow-md);
      cursor: pointer;
      background: var(--bg-card);
      isolation: isolate;
    }
    
    /* Neon border effect */
    .neon-border {
      position: absolute;
      inset: 0;
      border-radius: var(--radius-lg);
      border: 1px solid transparent;
      background: linear-gradient(var(--bg-card), var(--bg-card)) padding-box,
                  var(--bg-gradient-accent) border-box;
      opacity: 0;
      z-index: 3;
      pointer-events: none;
      transition: opacity 0.5s ease;
    }
    
    .movie-card:hover .neon-border {
      opacity: 1;
      box-shadow: 0 0 20px rgba(108, 99, 255, 0.3);
    }
    
    /* Hover effects */
    .movie-card:hover {
      transform: translateY(-15px) rotateY(5deg);
      box-shadow: var(--shadow-lg), 0 10px 30px rgba(108, 99, 255, 0.3);
    }
    
    .hover-effects {
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 30% 20%, rgba(108, 99, 255, 0.15), transparent 60%);
      opacity: 0;
      transition: var(--transition-normal);
      z-index: 1;
      pointer-events: none;
    }
    
    .movie-card:hover .hover-effects {
      opacity: 1;
    }
    
    /* Background image and overlay */
    .movie-bg {
      position: absolute;
      inset: 0;
      z-index: 0;
    }
    
    .movie-bg img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: var(--transition-normal);
    }
    
    .movie-card:hover .movie-bg img {
      transform: scale(1.08);
      filter: brightness(1.2) contrast(1.1);
    }
    
    .bg-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, 
                  var(--bg-darker) 0%, 
                  rgba(15, 20, 28, 0.85) 50%, 
                  rgba(15, 20, 28, 0.4) 100%);
      z-index: 1;
    }
    
    /* Glass panel with content */
    .glass-panel {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 1.8rem;
      background: linear-gradient(to top, 
                  rgba(21, 28, 38, 0.95) 0%, 
                  rgba(21, 28, 38, 0.8) 50%, 
                  rgba(21, 28, 38, 0) 100%);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      z-index: 2;
      display: flex;
      flex-direction: column;
      gap: 0.8rem;
      height: 65%;
      transition: var(--transition-normal);
    }
    
    .movie-card:hover .glass-panel {
      height: 72%;
    }
    
    /* Badges */
    .badges {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      margin-bottom: 0.5rem;
    }
    
    .year-badge, .genre-badge {
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      color: var(--text-secondary);
      font-size: 0.7rem;
      padding: 0.3rem 0.8rem;
      border-radius: var(--radius-full);
      backdrop-filter: blur(5px);
      -webkit-backdrop-filter: blur(5px);
      letter-spacing: 0.5px;
      font-weight: 500;
    }
    
    .vip-badge {
      background: var(--vip-gradient);
      color: var(--bg-darker);
      font-size: 0.7rem;
      font-weight: 700;
      padding: 0.3rem 0.8rem;
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      gap: 0.3rem;
      box-shadow: 0 0 15px rgba(255, 215, 0, 0.6);
      letter-spacing: 0.5px;
    }
    
    .vip-badge i {
      font-size: 0.8rem;
    }
    
    /* Movie title */
    .movie-title {
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: 1.5rem;
      margin: 0;
      color: var(--text-primary);
      line-height: 1.3;
      text-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      transition: var(--transition-normal);
    }
    
    .movie-card:hover .movie-title {
      color: white;
      text-shadow: 0 0 15px rgba(108, 99, 255, 0.7);
      transform: translateY(-2px);
    }
    
    /* Rating display */
    .rating-container {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin: 0.8rem 0;
    }
    
    .rating-bar {
      flex-grow: 1;
      height: 5px;
      background: rgba(255, 255, 255, 0.15);
      border-radius: var(--radius-full);
      overflow: hidden;
      position: relative;
    }
    
    .rating-fill {
      position: absolute;
      top: 0;
      left: 0;
      height: 100%;
      background: linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%);
      border-radius: var(--radius-full);
      box-shadow: 0 0 10px var(--primary);
    }
    
    .rating-number {
      font-weight: 700;
      color: var(--primary);
      font-size: 1rem;
      min-width: 3.5rem;
      text-align: right;
    }
    
    .rating-number span {
      font-weight: 400;
      opacity: 0.7;
      font-size: 0.8rem;
    }
    
    /* Movie stats */
    .movie-stats {
      display: flex;
      gap: 1.2rem;
      margin-top: 0.8rem;
    }
    
    .stat {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--text-muted);
      font-size: 0.85rem;
    }
    
    .stat i {
      color: var(--text-secondary);
      font-size: 1rem;
    }
    
    /* Action buttons */
    .action-buttons {
      display: flex;
      justify-content: space-between;
      margin-top: auto;
      padding-top: 1.2rem;
      position: relative;
    }
    
    .btn-circle {
      width: 3rem;
      height: 3rem;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      border: none;
      transition: var(--transition-normal);
      background: var(--glass-bg);
      color: var(--text-secondary);
      cursor: pointer;
      position: relative;
    }
    
    .btn-circle:hover {
      transform: translateY(-8px);
    }
    
    .btn-tooltip {
      position: absolute;
      bottom: -35px;
      left: 50%;
      transform: translateX(-50%) translateY(10px);
      background: var(--bg-darker);
      color: var(--text-secondary);
      padding: 0.4rem 1rem;
      border-radius: var(--radius-full);
      font-size: 0.8rem;
      white-space: nowrap;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      pointer-events: none;
      box-shadow: var(--shadow-md);
      border: 1px solid var(--glass-border);
      z-index: 10;
    }
    
    .btn-circle:hover .btn-tooltip {
      opacity: 1;
      visibility: visible;
      transform: translateX(-50%) translateY(0);
    }
    
    .btn-glass {
      backdrop-filter: blur(5px);
      -webkit-backdrop-filter: blur(5px);
      border: 1px solid var(--glass-border);
    }
    
    .btn-glass:hover {
      background: rgba(255, 255, 255, 0.15);
      color: white;
      border-color: rgba(255, 255, 255, 0.3);
    }
    
    .btn-save:hover {
      background: var(--primary);
      color: white;
      box-shadow: 0 0 15px rgba(108, 99, 255, 0.5);
    }
    
    .btn-saved {
      background: var(--primary);
      color: white;
      box-shadow: 0 0 10px rgba(108, 99, 255, 0.5);
    }
    
    .btn-saved:hover {
      background: var(--accent);
      box-shadow: 0 0 15px rgba(255, 107, 107, 0.5);
    }
    
    .btn-play {
      background: var(--primary);
      color: white;
      box-shadow: 0 0 10px rgba(108, 99, 255, 0.5);
    }
    
    .btn-play:hover {
      transform: translateY(-8px) scale(1.1);
      box-shadow: 0 0 20px rgba(108, 99, 255, 0.7);
    }
    
    .btn-play i {
      font-size: 1.3rem;
      margin-left: 2px;
    }
    
    /* Bottom indicator */
    .bottom-indicator {
      position: absolute;
      bottom: 15px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--primary);
      font-size: 0.8rem;
      font-weight: 500;
      opacity: 0;
      transition: var(--transition-normal);
    }
    
    .movie-card:hover .bottom-indicator {
      opacity: 1;
    }
    
    .indicator-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--primary);
      box-shadow: 0 0 10px var(--primary);
      animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
      0% { opacity: 0.5; transform: scale(0.8); }
      50% { opacity: 1; transform: scale(1.2); }
      100% { opacity: 0.5; transform: scale(0.8); }
    }
  `]
})
export class FilmKartaKomponenta implements OnInit {
  @Input() film!: Film;
  filmSacuvan = false;
  prijavljen = false;
  proverenaSlika = '';

  // Fallback slike za filmove
  private fallbackSlike = [
    'https://images.unsplash.com/photo-1542204165-65bf26472b9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  ];

  constructor(
    private filmServis: FilmServis,
    private autentifikacijaServis: AutentifikacijaServis
  ) {}

  ngOnInit(): void {
    this.prijavljen = this.autentifikacijaServis.daLiJePrijavljen();
    this.filmSacuvan = this.filmServis.daLiJeFilmSacuvan(this.film.id);
    this.postaviSliku();
  }
  
  private postaviSliku(): void {
    // Proveri da li film ima validnu sliku
    if (this.film.image && this.film.image.startsWith('http')) {
      this.proverenaSlika = this.film.image;
    } else {
      // Ako nema validnu sliku, koristi fallback sliku na osnovu ID-a filma
      const index = this.film.id % this.fallbackSlike.length;
      this.proverenaSlika = this.fallbackSlike[index];
    }
  }

  dohvatiZvezdice(): boolean[] {
    const zvezdice = [];
    for (let i = 1; i <= 5; i++) {
      zvezdice.push(i <= Math.round(this.film.rating));
    }
    return zvezdice;
  }

  promeniStanjeSacuvano(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    
    if (!this.prijavljen) return;

    if (this.filmSacuvan) {
      this.filmServis.ukloniFilm(this.film.id);
    } else {
      this.filmServis.sacuvajFilm(this.film);
    }
    this.filmSacuvan = !this.filmSacuvan;
  }
}