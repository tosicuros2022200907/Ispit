import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AutentifikacijaServis } from '../../servisi/autentifikacija.servis';
import { Korisnik } from '../../modeli/film.interfejs';
import { Subscription } from 'rxjs';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-zaglavlje',
  standalone: true,
  imports: [CommonModule, RouterModule],
  animations: [
    trigger('fadeInOut', [
      state('void', style({
        opacity: 0,
        transform: 'translateY(-10px)'
      })),
      transition('void <=> *', [
        animate('300ms ease-in-out')
      ])
    ]),
    trigger('slideIn', [
      state('void', style({
        transform: 'translateX(20px)',
        opacity: 0
      })),
      transition('void => *', [
        animate('400ms 100ms ease-out')
      ])
    ])
  ],
  template: `
    <header class="header-wrapper" [class.scrolled]="scrolled">
      <!-- Top notification bar -->
      <div class="notification-bar">
        <div class="container">
          <div class="d-flex justify-content-between align-items-center">
            <div class="notification-message">
              <i class="bi bi-megaphone-fill me-2"></i> Premium popust: 25% na sve VIP projekcije od ponedeljka do srede!
            </div>
            <div class="social-icons d-none d-md-flex">
              <a href="#" class="social-icon"><i class="bi bi-instagram"></i></a>
              <a href="#" class="social-icon"><i class="bi bi-facebook"></i></a>
              <a href="#" class="social-icon"><i class="bi bi-tiktok"></i></a>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Main navbar -->
      <nav class="navbar navbar-expand-lg main-nav">
        <div class="container">
          <!-- Logo area with student badge -->
          <div class="logo-container">
            <a class="navbar-brand" routerLink="/">
              <div class="logo-wrapper">
                <i class="bi bi-film brand-icon"></i>
                <div class="brand-text-container">
                  <span class="brand-text">Cineplexx2.0</span>
                  <span class="brand-tagline">Premium. Inovativno. Nezaboravno.</span>
                </div>
              </div>
            </a>
          </div>
          
          <!-- Mobile toggle button -->
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <i class="bi bi-list"></i>
          </button>
          
          <!-- Navigation links -->
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto">
              <li class="nav-item">
                <a class="nav-link" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
                  <i class="bi bi-house-door-fill"></i> Početna
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/filmovi" routerLinkActive="active">
                  <i class="bi bi-film"></i> Repertoar
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/o-nama" routerLinkActive="active">
                  <i class="bi bi-info-circle"></i> O nama
                </a>
              </li>
              
              <!-- Search button -->
              <li class="nav-item d-none d-lg-block">
                <a class="nav-link search-btn" (click)="toggleSearch()">
                  <i class="bi bi-search"></i>
                </a>
              </li>
              
              <!-- Login/Register buttons for non-authenticated users -->
              <li class="nav-item" *ngIf="!korisnik">
                <a class="nav-link register-btn ms-2" routerLink="/registracija">
                  <i class="bi bi-person-plus"></i> Registracija
                </a>
              </li>
              <li class="nav-item" *ngIf="!korisnik">
                <a class="nav-link login-btn ms-2" routerLink="/prijava">
                  <i class="bi bi-box-arrow-in-right"></i> Prijava
                </a>
              </li>
              
              <!-- User buttons for authenticated users -->
              <li class="nav-item" *ngIf="korisnik">
                <a class="nav-link profile-btn" routerLink="/profil">
                  <i class="bi bi-person-circle"></i>
                  <span class="d-none d-sm-inline">Profil</span>
                </a>
              </li>
              <li class="nav-item" *ngIf="korisnik">
                <a class="nav-link logout-btn" href="#" (click)="odjava()">
                  <i class="bi bi-box-arrow-right"></i>
                  <span class="d-none d-sm-inline">Odjava</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      
      <!-- Search overlay -->
      <div class="search-overlay" [class.active]="searchActive">
        <div class="container">
          <div class="search-container">
            <input type="text" class="search-input" placeholder="Pretraži filmove, događaje..." autofocus>
            <button class="search-close" (click)="toggleSearch()">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    /* General Header Styles */
    .header-wrapper {
      position: sticky;
      top: 0;
      z-index: 1000;
      transition: all 0.3s ease;
    }
    
    .header-wrapper.scrolled .notification-bar {
      height: 0;
      padding: 0;
      overflow: hidden;
    }
    
    .header-wrapper.scrolled .main-nav {
      padding: 0.6rem 0;
      background: rgba(10, 10, 20, 0.98);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
    }
    
    /* Notification Bar */
    .notification-bar {
      background: linear-gradient(90deg, #E50914, #B81D24);
      color: white;
      padding: 8px 0;
      font-size: 0.9rem;
      transition: all 0.3s ease;
    }
    
    .notification-message {
      font-weight: 600;
      letter-spacing: 0.3px;
    }
    
    .social-icons {
      display: flex;
      gap: 15px;
    }
    
    .social-icon {
      color: white;
      opacity: 0.9;
      transition: all 0.3s ease;
    }
    
    .social-icon:hover {
      opacity: 1;
      transform: translateY(-3px);
    }
    
    /* Main Navigation */
    .main-nav {
      background-color: rgba(18, 18, 32, 0.95);
      backdrop-filter: blur(15px);
      -webkit-backdrop-filter: blur(15px);
      padding: 15px 0;
      transition: all 0.3s ease;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }
    
    /* Logo Container */
    .logo-container {
      display: flex;
      align-items: center;
    }
    
    .navbar-brand {
      padding: 0;
      margin-right: 1.5rem;
    }
    
    .logo-wrapper {
      display: flex;
      align-items: center;
    }
    
    .brand-text-container {
      display: flex;
      flex-direction: column;
    }
    
    .brand-icon {
      font-size: 2.2rem;
      margin-right: 12px;
      color: #E50914;
      filter: drop-shadow(0 0 8px rgba(229, 9, 20, 0.5));
      transition: all 0.5s ease;
    }
    
    .navbar-brand:hover .brand-icon {
      transform: rotate(-10deg) scale(1.1);
      filter: drop-shadow(0 0 12px rgba(229, 9, 20, 0.7));
    }
    
    .brand-text {
      font-weight: 800;
      font-size: 1.4rem;
      letter-spacing: 0.5px;
      background: linear-gradient(45deg, #E50914, #B81D24);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: -2px;
    }
    
    .brand-tagline {
      font-size: 0.75rem;
      color: rgba(255, 255, 255, 0.7);
      letter-spacing: 1px;
      text-transform: uppercase;
      font-weight: 500;
    }
    
    /* Premium Badge */
    .premium-badge {
      display: flex;
      align-items: center;
      background: rgba(255, 215, 0, 0.15);
      border: 1px solid rgba(255, 215, 0, 0.3);
      border-radius: 30px;
      padding: 5px 12px;
      font-size: 0.8rem;
      color: #FFD700;
      font-weight: 600;
      gap: 6px;
      margin-left: 10px;
      transition: all 0.3s ease;
    }
    
    .premium-badge:hover {
      background: rgba(255, 215, 0, 0.25);
      transform: translateY(-2px);
    }
    
    /* Navigation Links */
    .navbar-nav {
      gap: 5px;
    }
    
    .navbar-nav .nav-link {
      color: var(--text-secondary);
      font-weight: 600;
      padding: 0.6rem 1.2rem;
      margin: 0 0.3rem;
      border-radius: var(--radius-full);
      transition: var(--transition-normal);
      position: relative;
      z-index: 1;
      border: 1px solid transparent;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .navbar-nav .nav-link i {
      font-size: 1.1rem;
      transition: var(--transition-fast);
    }
    
    .navbar-nav .nav-link:hover {
      color: var(--primary);
      border-color: var(--glass-border);
      background: var(--glass-bg);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      transform: translateY(-2px);
    }
    
    .navbar-nav .nav-link:hover i {
      transform: translateY(-2px);
      color: var(--primary);
    }
    
    .navbar-nav .nav-link.active {
      color: white;
      background: var(--primary);
      border-color: var(--primary);
      box-shadow: 0 5px 15px rgba(108, 99, 255, 0.3);
    }
    
    .navbar-nav .nav-link.active i {
      color: white;
    }
    
    /* Search Button */
    .search-btn {
      width: 42px;
      height: 42px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: 50%;
      cursor: pointer;
      margin-left: 10px;
      transition: var(--transition-normal);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    
    .search-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      transform: translateY(-3px) scale(1.05);
      border-color: var(--primary);
      box-shadow: 0 5px 15px rgba(108, 99, 255, 0.2);
    }
    
    .search-btn i {
      font-size: 1.2rem;
      color: var(--text-secondary);
      transition: var(--transition-fast);
    }
    
    .search-btn:hover i {
      color: var(--primary);
    }
    
    /* Register Button */
    .register-btn {
      background: transparent;
      color: var(--text-secondary) !important;
      border-radius: var(--radius-full) !important;
      padding: 0.6rem 1.5rem !important;
      box-shadow: var(--shadow-sm);
      transition: var(--transition-normal);
      position: relative;
      overflow: hidden;
      z-index: 1;
      margin-left: 15px;
      border: 1px solid var(--glass-border);
      font-weight: 600;
      letter-spacing: 0.5px;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    
    .register-btn i {
      font-size: 1.1rem;
      transition: var(--transition-fast);
      color: var(--secondary);
    }
    
    .register-btn::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(120deg, transparent, rgba(255, 255, 255, 0.1), transparent);
      transform: translateX(-100%);
      transition: var(--transition-normal);
      z-index: -1;
    }
    
    .register-btn:hover::before {
      transform: translateX(100%);
    }
    
    .register-btn:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 20px rgba(44, 204, 228, 0.2);
      border-color: var(--secondary);
      color: var(--secondary) !important;
    }
    
    .register-btn:hover i {
      transform: translateY(-2px);
    }
    
    /* Login Button */
    .login-btn {
      background: var(--primary);
      color: white !important;
      border-radius: var(--radius-full) !important;
      padding: 0.6rem 1.5rem !important;
      box-shadow: var(--shadow-sm);
      transition: var(--transition-normal);
      position: relative;
      overflow: hidden;
      z-index: 1;
      margin-left: 15px;
      border: none;
      font-weight: 600;
      letter-spacing: 0.5px;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .login-btn i {
      font-size: 1.1rem;
      transition: var(--transition-fast);
    }
    
    .login-btn::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(120deg, transparent, rgba(255, 255, 255, 0.2), transparent);
      transform: translateX(-100%);
      transition: var(--transition-normal);
      z-index: -1;
    }
    
    .login-btn:hover::before {
      transform: translateX(100%);
    }
    
    .login-btn:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 20px rgba(108, 99, 255, 0.4);
      background: var(--primary-dark);
    }
    
    .login-btn:hover i {
      transform: translateY(-2px);
    }
    
    /* Profile Button */
    .profile-btn {
      background-color: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-full);
      padding: 0.6rem 1.2rem !important;
      display: flex;
      align-items: center;
      gap: 10px;
      transition: var(--transition-normal);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      margin-left: 0.5rem;
    }
    
    .profile-btn:hover {
      background-color: rgba(255, 255, 255, 0.1);
      transform: translateY(-2px);
      border-color: var(--primary);
      box-shadow: 0 5px 15px rgba(108, 99, 255, 0.2);
      color: var(--primary);
    }
    
    /* Logout Button */
    .logout-btn {
      background-color: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-full);
      padding: 0.6rem 1.2rem !important;
      display: flex;
      align-items: center;
      gap: 10px;
      transition: var(--transition-normal);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      margin-left: 0.5rem;
    }
    
    .logout-btn:hover {
      background-color: rgba(255, 107, 107, 0.1);
      transform: translateY(-2px);
      border-color: var(--accent);
      box-shadow: 0 5px 15px rgba(255, 107, 107, 0.2);
      color: var(--accent);
    }
    
    .user-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: var(--bg-gradient-accent);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 1.2rem;
      box-shadow: var(--shadow-glow);
      transition: var(--transition-normal);
    }
    
    .user-menu:hover .user-avatar {
      transform: scale(1.1);
      box-shadow: 0 0 15px rgba(108, 99, 255, 0.5);
    }
    
    .user-info {
      display: flex;
      flex-direction: column;
      line-height: 1.2;
    }
    
    .user-name {
      font-size: 0.9rem;
      font-weight: 600;
    }
    
    .user-role {
      font-size: 0.75rem;
      color: rgba(255, 255, 255, 0.6);
    }
    
    /* Dropdown Menu */
    .dropdown-menu {
      background-color: var(--bg-card);
      backdrop-filter: blur(15px);
      -webkit-backdrop-filter: blur(15px);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-lg);
      padding: 1rem;
      margin-top: 1rem;
      min-width: 260px;
      transform-origin: top right;
      animation: dropdownFade 0.3s ease;
      border-top: 3px solid var(--primary);
    }
    
    .dropdown-header {
      color: rgba(255, 255, 255, 0.6);
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      padding: 10px 20px;
      font-weight: 600;
    }
    
    @keyframes dropdownFade {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .dropdown-item {
      color: var(--text-secondary);
      padding: 0.8rem 1rem;
      transition: var(--transition-fast);
      border-radius: var(--radius-sm);
      margin-bottom: 0.25rem;
      display: flex;
      align-items: center;
      gap: 0.8rem;
      position: relative;
      overflow: hidden;
      z-index: 1;
    }
    
    .dropdown-item::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(120deg, transparent, var(--glass-bg), transparent);
      transform: translateX(-100%);
      transition: var(--transition-normal);
      z-index: -1;
    }
    
    .dropdown-item:hover {
      color: var(--primary);
      transform: translateX(5px);
    }
    
    .dropdown-item:hover::before {
      transform: translateX(100%);
    }
    
    .dropdown-item i {
      font-size: 1.1rem;
      color: var(--text-muted);
      transition: var(--transition-fast);
    }
    
    .dropdown-item:hover i {
      color: var(--primary);
      transform: scale(1.1);
    }
    
    .dropdown-divider {
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      margin: 0.5rem 0;
    }
    
    /* Badge */
    .badge {
      background: var(--primary);
      font-weight: 600;
      font-size: 0.7rem;
      padding: 0.4em 0.7em;
      border-radius: var(--radius-full);
    }
    
    .pulse-badge {
      animation: pulse 2s infinite;
      position: relative;
    }
    
    .pulse-badge::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      box-shadow: 0 0 0 0 rgba(108, 99, 255, 0.7);
      animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
      0% { box-shadow: 0 0 0 0 rgba(108, 99, 255, 0.7); }
      70% { box-shadow: 0 0 0 8px rgba(108, 99, 255, 0); }
      100% { box-shadow: 0 0 0 0 rgba(108, 99, 255, 0); }
    }
    
    /* Search Overlay */
    .search-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 0;
      background: rgba(15, 20, 28, 0.95);
      z-index: 2000;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.3s ease, visibility 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      backdrop-filter: blur(15px);
      -webkit-backdrop-filter: blur(15px);
    }
    
    .search-overlay.active {
      height: 100%;
      opacity: 1;
      visibility: visible;
    }
    
    .search-container {
      width: 100%;
      max-width: 700px;
      position: relative;
    }
    
    .search-input {
      width: 100%;
      background: var(--glass-bg);
      border: 2px solid var(--glass-border);
      border-radius: var(--radius-full);
      padding: 1rem 4rem 1rem 1.5rem;
      font-size: 1.2rem;
      color: var(--text-primary);
      transition: var(--transition-normal);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    
    .search-input:focus {
      outline: none;
      border-color: var(--primary);
      box-shadow: 0 0 0 5px rgba(108, 99, 255, 0.2);
    }
    
    .search-close {
      position: absolute;
      right: 15px;
      top: 50%;
      transform: translateY(-50%);
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: 50%;
      color: var(--text-secondary);
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.2rem;
      cursor: pointer;
      transition: var(--transition-normal);
    }
    
    .search-close:hover {
      color: var(--primary);
      transform: translateY(-50%) rotate(90deg);
      border-color: var(--primary);
      box-shadow: 0 0 15px rgba(108, 99, 255, 0.3);
    }
    
    /* Mobile Navbar Toggler */
    .navbar-toggler {
      border: 1px solid var(--glass-border);
      background: var(--glass-bg);
      border-radius: var(--radius-sm);
      padding: 0.7rem;
      transition: var(--transition-normal);
      color: var(--text-secondary);
      font-size: 1.4rem;
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    
    .navbar-toggler:hover {
      border-color: var(--primary);
      color: var(--primary);
    }
    
    .navbar-toggler:focus {
      box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.3);
      outline: none;
    }
    
    /* Responsive Styles */
    @media (max-width: 992px) {
      .navbar-collapse {
        background-color: var(--bg-card);
        backdrop-filter: blur(15px);
        -webkit-backdrop-filter: blur(15px);
        border-radius: var(--radius-md);
        padding: 1.5rem;
        margin-top: 1rem;
        box-shadow: var(--shadow-lg);
        border: 1px solid var(--glass-border);
        border-top: 3px solid var(--primary);
        animation: slideDown 0.4s ease-out forwards;
      }
      
      @keyframes slideDown {
        from { opacity: 0; transform: translateY(-20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      .navbar-nav .nav-link {
        margin: 8px 0;
        padding: 12px 20px;
      }
      
      .register-btn,
      .login-btn {
        margin-top: 12px;
        margin-left: 0;
        display: inline-block;
        text-align: center;
        width: 100%;
      }
      
      .brand-tagline {
        display: none;
      }
      
      .brand-text {
        font-size: 1.2rem;
      }
      
      .brand-icon {
        font-size: 1.8rem;
      }
    }
    
    /* Search Active Body Style */
    :host-context(body.search-active) {
      overflow: hidden;
    }
  `]
})
export class ZaglavljeKomponenta implements OnInit, OnDestroy {
  korisnik: Korisnik | null = null;
  private pretplata: Subscription = new Subscription();
  public scrolled = false;
  public searchActive = false;

  constructor(
    private autentifikacijaServis: AutentifikacijaServis,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.pretplata.add(
      this.autentifikacijaServis.dohvatiKorisnika$().subscribe(korisnik => {
        this.korisnik = korisnik;
      })
    );
    
    // Check initial scroll position
    this.checkScroll();
  }
  
  @HostListener('window:scroll', [])
  checkScroll() {
    this.scrolled = window.scrollY > 50;
  }

  ngOnDestroy(): void {
    this.pretplata.unsubscribe();
  }

  odjava(): void {
    // Prevent default event behavior if needed
    this.autentifikacijaServis.odjaviKorisnika();
    this.router.navigate(['/']);
  }

  toggleSearch(): void {
    this.searchActive = !this.searchActive;
    
    // When search is active, add a class to the body to prevent scrolling
    if (this.searchActive) {
      document.body.classList.add('search-active');
    } else {
      document.body.classList.remove('search-active');
    }
  }
  
  prikaziEmail(): string {
    return this.korisnik ? this.korisnik.email : '';
  }
}