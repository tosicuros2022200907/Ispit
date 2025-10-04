import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FilmServis } from '../../servisi/film.servis';
import { AutentifikacijaServis } from '../../servisi/autentifikacija.servis';
import { Film } from '../../modeli/film.interfejs';
import { RezervacijaDialogKomponenta } from '../../komponente/rezervacija-dialog/rezervacija-dialog.komponenta';

@Component({
  selector: 'app-detalji-filma',
  standalone: true,
  imports: [CommonModule, RezervacijaDialogKomponenta],
  styles: [`
    /* Main page container */
    .movie-details-page {
      min-height: 100vh;
      background: var(--bg-dark);
      padding-top: 80px;
    }
    
    /* Hero section */
    .hero-section {
      position: relative;
      height: 80vh;
      min-height: 500px;
      overflow: hidden;
    }
    
    .hero-background {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
    }
    
    .hero-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: brightness(0.4) saturate(1.2);
      transform: scale(1.05);
      transition: transform 8s ease;
    }
    
    .movie-details-page:hover .hero-image {
      transform: scale(1.1);
    }
    
    .hero-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(
        to bottom,
        rgba(21, 28, 38, 0.7) 0%,
        rgba(21, 28, 38, 0.8) 50%,
        var(--bg-dark) 100%
      );
      z-index: 1;
    }
    
    .hero-overlay::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 100%;
      background: radial-gradient(circle at top right, rgba(108, 99, 255, 0.15), transparent 60%),
                  radial-gradient(circle at bottom left, rgba(44, 204, 228, 0.15), transparent 60%);
      z-index: -1;
    }
    
    .hero-content {
      position: relative;
      z-index: 2;
      height: 100%;
      display: flex;
      align-items: flex-end;
      padding-bottom: 4rem;
    }
    
    .back-button-container {
      position: absolute;
      top: 2rem;
      left: 0;
    }
    
    .back-button {
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-full);
      color: var(--text-secondary);
      padding: 0.7rem 1.5rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-weight: 500;
      transition: var(--transition-normal);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      position: relative;
      overflow: hidden;
      z-index: 10;
    }
    
    .back-button::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%);
      opacity: 0;
      z-index: -1;
      transition: opacity 0.3s ease;
    }
    
    .back-button i {
      transition: transform 0.3s ease;
    }
    
    .back-button:hover {
      transform: translateX(-5px);
      color: white;
      border-color: transparent;
      box-shadow: var(--shadow-glow);
    }
    
    .back-button:hover::before {
      opacity: 1;
    }
    
    .back-button:hover i {
      transform: translateX(-3px);
    }
    
    .back-button::after {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, transparent 50%);
      opacity: 0;
      transition: opacity 0.3s ease;
      z-index: -1;
      transform: translate(-50%, -50%);
      pointer-events: none;
    }
    
    .back-button:active::after {
      opacity: 0.5;
    }
    
    .movie-intro {
      max-width: 800px;
    }
    
    .movie-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 0.8rem;
      margin-bottom: 1.5rem;
    }
    
    .year-badge, .genre-badge, .duration-badge {
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      color: var(--text-secondary);
      font-size: 0.9rem;
      padding: 0.4rem 1rem;
      border-radius: var(--radius-full);
      backdrop-filter: blur(5px);
      -webkit-backdrop-filter: blur(5px);
    }
    
    .duration-badge {
      display: flex;
      align-items: center;
      gap: 0.4rem;
    }
    
    .vip-badge {
      background: var(--vip-gradient);
      color: var(--bg-darker);
      font-size: 0.9rem;
      font-weight: 700;
      padding: 0.4rem 1rem;
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      gap: 0.5rem;
      box-shadow: 0 0 15px rgba(255, 215, 0, 0.6);
    }
    
    .movie-title {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 3.5rem;
      margin-bottom: 1.5rem;
      color: var(--text-primary);
      text-shadow: 0 0 20px rgba(0, 0, 0, 0.5);
      line-height: 1.2;
      position: relative;
      display: inline-block;
      transition: var(--transition-normal);
      animation: fadeInUp 1s ease-out forwards;
    }
    
    .movie-title::after {
      content: '';
      position: absolute;
      bottom: -10px;
      left: 0;
      width: 0;
      height: 3px;
      background: linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%);
      transition: width 0.8s ease;
    }
    
    .movie-details-page:hover .movie-title::after {
      width: 100%;
    }
    
    .movie-details-page:hover .movie-title {
      text-shadow: 0 0 30px rgba(108, 99, 255, 0.5);
      transform: translateY(-5px);
    }
    
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .rating-container {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    
    .rating-stars {
      display: flex;
      gap: 0.3rem;
      animation: fadeIn 1.2s ease-out forwards;
      animation-delay: 0.3s;
      opacity: 0;
    }
    
    .rating-stars i {
      color: var(--warning);
      font-size: 1.5rem;
      transition: var(--transition-normal);
      transform: scale(0.8);
    }
    
    .rating-stars i:nth-child(1) { animation: popIn 0.4s ease-out 0.5s forwards; }
    .rating-stars i:nth-child(2) { animation: popIn 0.4s ease-out 0.6s forwards; }
    .rating-stars i:nth-child(3) { animation: popIn 0.4s ease-out 0.7s forwards; }
    .rating-stars i:nth-child(4) { animation: popIn 0.4s ease-out 0.8s forwards; }
    .rating-stars i:nth-child(5) { animation: popIn 0.4s ease-out 0.9s forwards; }
    
    .rating-stars i.bi-star-fill {
      color: var(--warning);
      text-shadow: 0 0 10px rgba(255, 209, 102, 0.7);
    }
    
    .rating-stars:hover i {
      transform: scale(0.9);
    }
    
    .rating-stars:hover i:hover {
      transform: scale(1.3);
      color: var(--warning);
      text-shadow: 0 0 15px rgba(255, 209, 102, 0.9);
    }
    
    @keyframes popIn {
      0% { transform: scale(0.8); opacity: 0; }
      70% { transform: scale(1.2); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }
    
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    .rating-number {
      font-weight: 700;
      color: var(--text-primary);
      font-size: 1.2rem;
    }
    
    .rating-number span {
      font-weight: 400;
      opacity: 0.7;
      font-size: 1rem;
      margin-left: 0.2rem;
    }
    
    /* Content section */
    .content-section {
      padding: 4rem 0;
      position: relative;
    }
    
    .content-grid {
      display: grid;
      grid-template-columns: 1fr 350px;
      gap: 2rem;
    }
    
    /* Main content */
    .main-content {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }
    
    .content-card {
      background: var(--bg-card);
      border-radius: var(--radius-lg);
      overflow: hidden;
      border: 1px solid var(--glass-border);
      box-shadow: var(--shadow-md);
      transition: var(--transition-normal);
      position: relative;
    }
    
    .content-card:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-lg);
      border-color: rgba(108, 99, 255, 0.3);
    }
    
    .content-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 3px;
      background: linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.5s ease;
      z-index: 1;
    }
    
    .content-card:hover::before {
      transform: scaleX(1);
    }
    
    .section-title {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      padding: 1.5rem;
      margin: 0;
      border-bottom: 1px solid var(--glass-border);
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--text-primary);
    }
    
    .section-title i {
      color: var(--primary);
      font-size: 1.3rem;
    }
    
    .card-body {
      padding: 1.5rem;
    }
    
    .movie-description, .movie-plot {
      color: var(--text-secondary);
      font-size: 1.1rem;
      line-height: 1.8;
      margin: 0;
    }
    
    .cast-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.8rem;
    }
    
    .cast-item {
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      color: var(--text-secondary);
      padding: 0.5rem 1.2rem;
      border-radius: var(--radius-full);
      font-size: 0.95rem;
      transition: var(--transition-normal);
      cursor: pointer;
      position: relative;
      overflow: hidden;
    }
    
    .cast-item::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(
        90deg,
        transparent,
        rgba(255, 255, 255, 0.2),
        transparent
      );
      transition: left 0.7s ease;
    }
    
    .cast-item:hover::before {
      left: 100%;
    }
    
    .cast-item:hover {
      background: var(--primary);
      color: white;
      border-color: var(--primary);
      transform: translateY(-3px) scale(1.05);
      box-shadow: var(--shadow-glow);
    }
    
    /* Sidebar */
    .sidebar {
      position: sticky;
      top: 100px;
      height: fit-content;
    }
    
    .sidebar-card {
      background: var(--bg-card);
      border-radius: var(--radius-lg);
      overflow: hidden;
      border: 1px solid var(--glass-border);
      box-shadow: var(--shadow-md);
      transition: var(--transition-normal);
      position: relative;
      animation: slideInRight 0.8s ease-out forwards;
    }
    
    .sidebar-card:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-lg), 0 10px 30px rgba(108, 99, 255, 0.2);
    }
    
    .sidebar-card::after {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, transparent 96%, var(--primary) 96%, var(--primary) 100%);
      z-index: 0;
    }
    
    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(50px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
    
    .sidebar-header {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      padding: 1.5rem;
      border-bottom: 1px solid var(--glass-border);
      font-size: 1.3rem;
      font-weight: 600;
      color: var(--text-primary);
    }
    
    .sidebar-header i {
      color: var(--primary);
    }
    
    .sidebar-body {
      padding: 1.5rem;
    }
    
    .info-item {
      margin-bottom: 1.2rem;
      padding: 0.8rem;
      border-radius: var(--radius-md);
      transition: var(--transition-normal);
      position: relative;
      z-index: 1;
      border: 1px solid transparent;
    }
    
    .info-item:hover {
      background: var(--glass-bg);
      border-color: var(--glass-border);
      transform: translateX(5px);
    }
    
    .info-label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--text-muted);
      font-size: 0.9rem;
      margin-bottom: 0.4rem;
      transition: var(--transition-normal);
    }
    
    .info-item:hover .info-label {
      color: var(--primary);
    }
    
    .info-label i {
      transition: var(--transition-normal);
    }
    
    .info-item:hover .info-label i {
      transform: scale(1.2);
      color: var(--primary);
    }
    
    .info-value {
      color: var(--text-primary);
      font-size: 1.1rem;
      font-weight: 500;
      transition: var(--transition-normal);
      position: relative;
      display: inline-block;
    }
    
    .info-item:hover .info-value {
      color: var(--text-primary);
      text-shadow: 0 0 10px rgba(255, 255, 255, 0.1);
    }
    
    .action-buttons {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-top: 2rem;
    }
    
    .action-button {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.8rem;
      padding: 1rem;
      border-radius: var(--radius-md);
      font-weight: 600;
      font-size: 1rem;
      transition: var(--transition-normal);
      border: none;
      position: relative;
      overflow: hidden;
      cursor: pointer;
      z-index: 5;
    }
    
    .action-button::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 0;
      height: 0;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      transform: translate(-50%, -50%);
      transition: width 0.6s ease, height 0.6s ease;
      z-index: 1;
      pointer-events: none;
    }
    
    .action-button:hover::before {
      width: 300px;
      height: 300px;
    }
    
    .action-button i, .action-button span {
      position: relative;
      z-index: 2;
      transition: var(--transition-normal);
      pointer-events: none;
    }
    
    .action-button:hover i {
      transform: scale(1.2);
    }
    
    .save-button {
      background: var(--glass-bg);
      color: var(--text-primary);
      border: 1px solid var(--glass-border);
    }
    
    .save-button:hover {
      background: var(--primary);
      color: white;
      border-color: var(--primary);
      box-shadow: var(--shadow-glow);
      transform: translateY(-3px);
    }
    
    .save-button.saved {
      background: var(--primary);
      color: white;
      border-color: var(--primary);
    }
    
    .save-button.saved:hover {
      background: var(--accent);
      border-color: var(--accent);
      box-shadow: 0 0 15px rgba(255, 107, 107, 0.5);
    }
    
    .ticket-button {
      background: var(--primary);
      color: white;
      box-shadow: var(--shadow-sm);
    }
    
    .ticket-button:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-glow);
    }
    
    .ticket-button::after {
      content: '';
      position: absolute;
      top: -10px;
      right: -10px;
      width: 20px;
      height: 20px;
      background: var(--warning);
      border-radius: 50%;
      opacity: 0;
      transform: scale(0);
      transition: transform 0.3s ease, opacity 0.3s ease;
    }
    
    .ticket-button:hover::after {
      opacity: 0.8;
      transform: scale(1);
      animation: pulse 2s infinite;
    }
    
    .share-button {
      background: var(--glass-bg);
      color: var(--text-primary);
      border: 1px solid var(--glass-border);
    }
    
    .share-button:hover {
      background: var(--secondary);
      color: white;
      border-color: var(--secondary);
      transform: translateY(-3px);
      box-shadow: 0 0 15px rgba(44, 204, 228, 0.5);
    }
    
    /* Loading state */
    .loading-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-dark);
      padding-top: 80px;
      position: relative;
      overflow: hidden;
    }
    
    .loading-container::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at 30% 30%, rgba(108, 99, 255, 0.05), transparent 60%),
                  radial-gradient(circle at 70% 70%, rgba(44, 204, 228, 0.05), transparent 60%);
      z-index: 0;
    }
    
    .loading-content {
      text-align: center;
      position: relative;
      z-index: 1;
    }
    
    .loading-spinner {
      position: relative;
      width: 120px;
      height: 120px;
      margin: 0 auto 2rem;
    }
    
    .spinner-glow {
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: var(--primary);
      opacity: 0.2;
      filter: blur(20px);
      animation: pulse 2s infinite;
    }
    
    .loading-spinner::before {
      content: '';
      position: absolute;
      top: -10px;
      left: -10px;
      right: -10px;
      bottom: -10px;
      border: 2px solid var(--primary);
      border-radius: 50%;
      animation: spin 3s linear infinite;
      opacity: 0.7;
    }
    
    .loading-spinner::after {
      content: '';
      position: absolute;
      top: -5px;
      left: -5px;
      right: -5px;
      bottom: -5px;
      border: 2px dashed var(--secondary);
      border-radius: 50%;
      animation: spin 8s linear infinite reverse;
      opacity: 0.5;
    }
    
    .loading-spinner i {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 3rem;
      color: var(--primary);
      animation: fadeInOut 2s ease-in-out infinite;
    }
    
    .loading-content h3 {
      color: var(--text-primary);
      font-weight: 500;
      position: relative;
      display: inline-block;
    }
    
    .loading-content h3::after {
      content: '...';
      position: absolute;
      right: -20px;
      animation: loadingDots 1.5s infinite;
    }
    
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    
    @keyframes fadeInOut {
      0%, 100% { opacity: 0.7; }
      50% { opacity: 1; }
    }
    
    @keyframes loadingDots {
      0% { content: '.'; }
      33% { content: '..'; }
      66% { content: '...'; }
    }
    
    /* Not found */
    .not-found-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-dark);
      padding-top: 80px;
      position: relative;
      overflow: hidden;
    }
    
    .not-found-container::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at 30% 30%, rgba(255, 107, 107, 0.05), transparent 60%),
                  radial-gradient(circle at 70% 70%, rgba(255, 107, 107, 0.05), transparent 60%);
      z-index: 0;
    }
    
    .not-found-content {
      text-align: center;
      max-width: 500px;
      padding: 2rem;
      position: relative;
      z-index: 1;
      animation: fadeInUp 0.8s ease-out forwards;
    }
    
    .not-found-icon {
      position: relative;
      width: 150px;
      height: 150px;
      margin: 0 auto 2rem;
      animation: float 4s ease-in-out infinite;
    }
    
    .not-found-icon i {
      font-size: 6rem;
      color: var(--text-muted);
      position: relative;
      z-index: 1;
    }
    
    .not-found-icon::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 120px;
      height: 120px;
      background: rgba(255, 107, 107, 0.1);
      border-radius: 50%;
      transform: translate(-50%, -50%);
      z-index: 0;
      animation: pulse 2s infinite;
    }
    
    .not-found-x {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 100%;
      height: 100%;
      z-index: 2;
    }
    
    .not-found-x:before, .not-found-x:after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 70%;
      height: 5px;
      background: var(--accent);
      border-radius: var(--radius-full);
      box-shadow: 0 0 10px rgba(255, 107, 107, 0.7);
    }
    
    .not-found-x:before {
      transform: translate(-50%, -50%) rotate(45deg);
      animation: growX 0.5s ease-out forwards;
    }
    
    .not-found-x:after {
      transform: translate(-50%, -50%) rotate(-45deg);
      animation: growX 0.5s ease-out 0.2s forwards;
    }
    
    .not-found-content h2 {
      color: var(--text-primary);
      font-size: 2.5rem;
      margin-bottom: 1rem;
      font-weight: 700;
      text-shadow: 0 0 10px rgba(255, 107, 107, 0.3);
    }
    
    .not-found-content p {
      color: var(--text-secondary);
      margin-bottom: 2rem;
      font-size: 1.2rem;
      max-width: 400px;
      margin-left: auto;
      margin-right: auto;
    }
    
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-15px); }
    }
    
    @keyframes growX {
      from { width: 0; opacity: 0; }
      to { width: 70%; opacity: 1; }
    }
    
    /* Responsive */
    @media (max-width: 992px) {
      .content-grid {
        grid-template-columns: 1fr;
      }
      
      .sidebar {
        position: static;
      }
      
      .movie-title {
        font-size: 2.5rem;
      }
    }
    
    @media (max-width: 768px) {
      .hero-section {
        height: 60vh;
      }
      
      .movie-title {
        font-size: 2rem;
      }
      
      .rating-stars i {
        font-size: 1.2rem;
      }
      
      .rating-number {
        font-size: 1rem;
      }
    }
  `],
  template: `
    <div class="movie-details-page" *ngIf="film">
      <!-- Hero section with parallax effect -->
      <section class="hero-section">
        <div class="hero-background">
          <img [src]="film.image" [alt]="film.title" class="hero-image">
          <div class="hero-overlay"></div>
        </div>
        
        <div class="hero-content">
          <div class="container">
            <div class="back-button-container">
              <button class="back-button" (click)="vratiSeNazad()">
                <i class="bi bi-arrow-left"></i>
                <span>Nazad</span>
              </button>
            </div>
            
            <div class="movie-intro">
              <div class="movie-badges">
                <div class="year-badge">{{ film.year }}</div>
                <div class="genre-badge">{{ film.genre }}</div>
                <div class="duration-badge"><i class="bi bi-clock"></i> {{ film.duration }} min</div>
                <div class="vip-badge" *ngIf="film.year >= 2024">
                  <i class="bi bi-stars"></i>
                  <span>PREMIUM</span>
                </div>
              </div>
              
              <h1 class="movie-title">{{ film.title }}</h1>
              
              <div class="rating-container">
                <div class="rating-stars">
                  <i *ngFor="let star of [1,2,3,4,5]" 
                     class="bi" 
                     [class.bi-star-fill]="star <= getRoundedRating()" 
                     [class.bi-star]="star > getRoundedRating()"></i>
                </div>
                <div class="rating-number">{{ film.rating.toFixed(1) }}<span>/5</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Content section -->
      <section class="content-section">
        <div class="container">
          <div class="content-grid">
            <!-- Main content -->
            <div class="main-content">
              <!-- Description -->
              <div class="content-card">
                <h2 class="section-title">
                  <i class="bi bi-file-text"></i>
                  <span>Opis</span>
                </h2>
                <div class="card-body">
                  <p class="movie-description">{{ film.description }}</p>
                </div>
              </div>
              
              <!-- Plot -->
              <div class="content-card" *ngIf="film.plot">
                <h2 class="section-title">
                  <i class="bi bi-film"></i>
                  <span>Radnja</span>
                </h2>
                <div class="card-body">
                  <p class="movie-plot">{{ film.plot }}</p>
                </div>
              </div>
              
              <!-- Cast -->
              <div class="content-card" *ngIf="film.cast && film.cast.length > 0">
                <h2 class="section-title">
                  <i class="bi bi-people"></i>
                  <span>Glumci</span>
                </h2>
                <div class="card-body">
                  <div class="cast-list">
                    <div *ngFor="let glumac of film.cast" class="cast-item">
                      {{ glumac }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Sidebar -->
            <div class="sidebar">
              <div class="sidebar-card">
                <div class="sidebar-header">
                  <i class="bi bi-info-circle"></i>
                  <span>Informacije</span>
                </div>
                
                <div class="sidebar-body">
                  <div class="info-item">
                    <div class="info-label"><i class="bi bi-megaphone"></i> Režiser</div>
                    <div class="info-value">{{ film.director }}</div>
                  </div>
                  
                  <div class="info-item">
                    <div class="info-label"><i class="bi bi-calendar3"></i> Godina</div>
                    <div class="info-value">{{ film.year }}</div>
                  </div>
                  
                  <div class="info-item">
                    <div class="info-label"><i class="bi bi-clock"></i> Trajanje</div>
                    <div class="info-value">{{ film.duration }} minuta</div>
                  </div>
                  
                  <div class="info-item">
                    <div class="info-label"><i class="bi bi-tags"></i> Žanr</div>
                    <div class="info-value">{{ film.genre }}</div>
                  </div>
                  
                  <div class="action-buttons">
                    <button 
                      *ngIf="prijavljen" 
                      class="action-button save-button"
                      [class.saved]="filmSacuvan"
                      (click)="promeniStanjeSacuvano($event)">
                      <i class="bi" [ngClass]="filmSacuvan ? 'bi-bookmark-check' : 'bi-bookmark-plus'"></i>
                      <span>{{ filmSacuvan ? 'Sačuvano' : 'Sačuvaj film' }}</span>
                    </button>
                    
                    <button class="action-button ticket-button" (click)="prikaziRezervacijuDialog($event)">
                      <i class="bi bi-ticket-perforated"></i>
                      <span>Rezerviši kartu</span>
                    </button>
                    
                    <button class="action-button share-button" (click)="podeliFilm($event)">
                      <i class="bi bi-share"></i>
                      <span>Podeli</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    
    <!-- Loading state -->
    <div class="loading-container" *ngIf="ucitavanje">
      <div class="loading-content">
        <div class="loading-spinner">
          <div class="spinner-glow"></div>
          <i class="bi bi-film"></i>
        </div>
        <h3>Učitavanje filma...</h3>
      </div>
    </div>
    
    <!-- Not found -->
    <div class="not-found-container" *ngIf="!film && !ucitavanje">
      <div class="not-found-content">
        <div class="not-found-icon">
          <i class="bi bi-film"></i>
          <div class="not-found-x"></div>
        </div>
        <h2>Film nije pronađen</h2>
        <p>Film koji tražite ne postoji ili je uklonjen.</p>
        <button class="back-button" (click)="vratiSeNazad()">
          <i class="bi bi-arrow-left"></i>
          <span>Nazad na filmove</span>
        </button>
      </div>
    </div>
    
    <!-- Rezervacija dialog -->
    <app-rezervacija-dialog 
      [film]="film" 
      [prikaziDialog]="prikaziRezervaciju"
      (zatvori)="zatvoriRezervacijuDialog()"
    ></app-rezervacija-dialog>
  `
})
export class DetaljiFilmaKomponenta implements OnInit {
  film: Film | null = null;
  ucitavanje = true;
  filmSacuvan = false;
  prijavljen = false;
  prikaziRezervaciju = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private filmServis: FilmServis,
    private autentifikacijaServis: AutentifikacijaServis
  ) {}

  ngOnInit(): void {
    this.prijavljen = this.autentifikacijaServis.daLiJePrijavljen();
    
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.ucitajFilm(id);
    } else {
      this.ucitavanje = false;
    }
  }

  ucitajFilm(id: number): void {
    this.filmServis.dohvatiFilmPoId(id).subscribe({
      next: (film) => {
        this.film = film;
        this.filmSacuvan = this.filmServis.daLiJeFilmSacuvan(film.id);
        this.ucitavanje = false;
      },
      error: (greska) => {
        console.error('Greška pri učitavanju filma:', greska);
        this.ucitavanje = false;
      }
    });
  }

  dohvatiZvezdice(): boolean[] {
    if (!this.film) return [];
    const zvezdice = [];
    for (let i = 1; i <= 5; i++) {
      zvezdice.push(i <= Math.round(this.film.rating));
    }
    return zvezdice;
  }

  promeniStanjeSacuvano(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    console.log('Klik na dugme za čuvanje');
    if (!this.film) {
      console.error('Film nije učitan');
      return;
    }
    
    if (!this.prijavljen) {
      alert('Morate biti prijavljeni da biste sačuvali film.');
      this.router.navigate(['/prijava']);
      return;
    }

    console.log('Menjam stanje sačuvanosti filma:', this.film.title);
    
    try {
      if (this.filmSacuvan) {
        this.filmServis.ukloniFilm(this.film.id);
        console.log('Film uklonjen iz sačuvanih');
      } else {
        this.filmServis.sacuvajFilm(this.film);
        console.log('Film dodat u sačuvane');
      }
      this.filmSacuvan = !this.filmSacuvan;
    } catch (error) {
      console.error('Greška pri promeni stanja sačuvanosti:', error);
    }
  }

  vratiSeNazad(): void {
    this.router.navigate(['/filmovi']);
  }
  
  getRoundedRating(): number {
    if (!this.film) return 0;
    return Math.round(this.film.rating);
  }
  
  prikaziRezervacijuDialog(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    console.log('Klik na dugme za rezervaciju');
    console.log('Pokušaj otvaranja dijaloga za rezervaciju');
    
    if (!this.film) {
      console.error('Film nije učitan');
      return;
    }
    
    if (!this.prijavljen) {
      alert('Morate biti prijavljeni da biste rezervisali kartu.');
      this.router.navigate(['/prijava']);
      return;
    }
    
    console.log('Otvaram dijalog za rezervaciju filma:', this.film.title);
    this.prikaziRezervaciju = true;
  }
  
  zatvoriRezervacijuDialog(): void {
    console.log('Zatvaranje dijaloga za rezervaciju');
    this.prikaziRezervaciju = false;
  }
  
  podeliFilm(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    console.log('Klik na dugme za deljenje');
    if (!this.film) {
      console.error('Film nije učitan');
      return;
    }
    
    console.log('Deljenje filma:', this.film.title);
    
    // Kreiraj tekst za deljenje
    const naslov = this.film.title;
    const godina = this.film.year;
    const reziser = this.film.director;
    const ocena = this.film.rating.toFixed(1);
    
    const tekstZaDeljenje = `Pogledaj film "${naslov}" (${godina}) režisera ${reziser} sa ocenom ${ocena}/5 na Cineplexx2.0!`;
    
    // Pokušaj da koristi Web Share API ako je dostupan
    if (navigator.share) {
      navigator.share({
        title: `Film: ${naslov}`,
        text: tekstZaDeljenje,
        url: window.location.href
      })
      .then(() => console.log('Uspešno podeljeno'))
      .catch((error) => console.error('Greška pri deljenju:', error));
    } else {
      // Fallback ako Web Share API nije dostupan
      try {
        navigator.clipboard.writeText(`${tekstZaDeljenje}\n${window.location.href}`);
        alert('Link je kopiran u clipboard!');
      } catch (err) {
        console.error('Greška pri kopiranju u clipboard:', err);
        // Poslednji fallback - prikaži tekst korisniku da može ručno da kopira
        prompt('Kopirajte ovaj tekst da podelite film:', `${tekstZaDeljenje}\n${window.location.href}`);
      }
    }
  }
}