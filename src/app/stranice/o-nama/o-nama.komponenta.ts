import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-o-nama',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="about-page">
      <!-- Hero section -->
      <section class="hero-section">
        <div class="container">
          <div class="hero-content">
            <h1>O nama</h1>
            <div class="divider"></div>
            <p class="lead">Moderna platforma za ljubitelje filmova</p>
          </div>
        </div>
      </section>
      
      <!-- Main content -->
      <section class="content-section">
        <div class="container">
          <div class="about-card">
            <div class="about-icon">
              <i class="bi bi-film"></i>
            </div>
            <div class="about-text">
              <h2>Naša priča</h2>
              <p>
                Cineplexx2.0 je moderna platforma za ljubitelje filmova koja pruža jedinstveno iskustvo gledanja i otkrivanja filmova. 
                Naš cilj je da spojimo najnoviju tehnologiju sa ljubavlju prema filmskoj umetnosti i pružimo korisnicima 
                intuitivno i vizuelno zadovoljavajuće iskustvo.
              </p>
              <p>
                Verujemo da svaki film zaslužuje da bude viđen u najboljem mogućem svetlu, zato smo stvorili 
                platformu koja ističe kvalitet i estetiku, pružajući vam sve informacije koje su vam potrebne 
                na elegantan i pristupačan način.
              </p>
            </div>
          </div>
          
          <div class="features-grid">
            <div class="feature-card">
              <div class="feature-icon">
                <i class="bi bi-collection-play"></i>
              </div>
              <h3>Bogata kolekcija</h3>
              <p>Pristup raznovrsnoj kolekciji filmova svih žanrova i epoha</p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">
                <i class="bi bi-search"></i>
              </div>
              <h3>Napredna pretraga</h3>
              <p>Lako pronađite filmove po žanru, godini, oceni ili glumcima</p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">
                <i class="bi bi-bookmark-heart"></i>
              </div>
              <h3>Lična kolekcija</h3>
              <p>Čuvajte svoje omiljene filmove i kreirajte sopstvenu biblioteku</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .about-page {
      padding-top: 80px;
      min-height: 100vh;
      background: var(--bg-dark);
    }
    
    /* Hero section */
    .hero-section {
      padding: 6rem 0 4rem;
      background: var(--bg-gradient);
      position: relative;
      overflow: hidden;
    }
    
    .hero-section::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at top right, rgba(108, 99, 255, 0.1), transparent 60%),
                  radial-gradient(circle at bottom left, rgba(44, 204, 228, 0.1), transparent 60%);
      z-index: 0;
    }
    
    .hero-content {
      position: relative;
      z-index: 1;
      text-align: center;
      max-width: 800px;
      margin: 0 auto;
    }
    
    .hero-content h1 {
      font-size: 4rem;
      font-weight: 800;
      margin-bottom: 1.5rem;
      background: var(--bg-gradient-accent);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    .divider {
      width: 80px;
      height: 4px;
      background: var(--primary);
      margin: 0 auto 2rem;
      border-radius: var(--radius-full);
    }
    
    .lead {
      font-size: 1.5rem;
      color: var(--text-secondary);
    }
    
    /* Content section */
    .content-section {
      padding: 5rem 0;
    }
    
    .about-card {
      display: flex;
      gap: 3rem;
      margin-bottom: 5rem;
      align-items: center;
    }
    
    .about-icon {
      font-size: 5rem;
      color: var(--primary);
      filter: drop-shadow(var(--neon-glow));
    }
    
    .about-text h2 {
      font-size: 2.5rem;
      margin-bottom: 1.5rem;
      color: var(--text-primary);
    }
    
    .about-text p {
      font-size: 1.1rem;
      color: var(--text-secondary);
      margin-bottom: 1.5rem;
      line-height: 1.8;
    }
    
    /* Features grid */
    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 2rem;
    }
    
    .feature-card {
      background: var(--bg-card);
      border-radius: var(--radius-md);
      padding: 2rem;
      text-align: center;
      transition: var(--transition-normal);
      border: 1px solid var(--glass-border);
    }
    
    .feature-card:hover {
      transform: translateY(-10px);
      box-shadow: var(--shadow-md);
      border-color: var(--primary);
    }
    
    .feature-icon {
      font-size: 3rem;
      color: var(--primary);
      margin-bottom: 1.5rem;
    }
    
    .feature-card h3 {
      font-size: 1.5rem;
      margin-bottom: 1rem;
      color: var(--text-primary);
    }
    
    .feature-card p {
      color: var(--text-secondary);
    }
    
    /* Responsive */
    @media (max-width: 768px) {
      .about-card {
        flex-direction: column;
        text-align: center;
        gap: 1.5rem;
      }
      
      .hero-content h1 {
        font-size: 3rem;
      }
      
      .lead {
        font-size: 1.2rem;
      }
    }
  `]
})
export class ONamaKomponenta {}