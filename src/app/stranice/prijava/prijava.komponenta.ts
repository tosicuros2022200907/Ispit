import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AutentifikacijaServis } from '../../servisi/autentifikacija.servis';

@Component({
  selector: 'app-prijava',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="login-container">
      <div class="login-backdrop"></div>
      
      <div class="login-card-wrapper">
        <!-- Logo and branding -->
        <div class="login-branding">
          <div class="logo-container">
            <div class="logo-icon">
              <i class="bi bi-film"></i>
            </div>
          </div>
          <h1 class="brand-name">Cineplexx<span class="version">2.0</span></h1>
        </div>
        
        <!-- Login card -->
        <div class="login-card">
          <div class="card-glow"></div>
          <div class="card-content">
            <h2 class="login-title">Prijava</h2>
            
            <form (ngSubmit)="posaljiFormu()" #formaPrijave="ngForm">
              <div class="form-group">
                <label for="email" class="form-label">
                  <i class="bi bi-envelope"></i>
                  <span>Email</span>
                </label>
                <div class="input-wrapper">
                  <input 
                    type="email" 
                    class="form-control" 
                    id="email"
                    [(ngModel)]="email" 
                    name="email"
                    required 
                    placeholder="user&#64;gmail.com">
                  <div class="input-focus-effect"></div>
                </div>
              </div>
              
              <div class="form-group">
                <label for="password" class="form-label">
                  <i class="bi bi-lock"></i>
                  <span>Lozinka</span>
                </label>
                <div class="input-wrapper">
                  <input 
                    type="password" 
                    class="form-control" 
                    id="password"
                    [(ngModel)]="lozinka" 
                    name="password"
                    required 
                    placeholder="Unesite lozinku">
                  <div class="input-focus-effect"></div>
                </div>
              </div>
              
              <div class="error-message" *ngIf="porukuGreske">
                <i class="bi bi-exclamation-triangle"></i>
                <span>{{ porukuGreske }}</span>
              </div>
              
              <div class="form-actions">
                <button 
                  type="submit" 
                  class="btn-login"
                  [disabled]="!formaPrijave.form.valid || isLoading"
                  [class.loading]="isLoading">
                  <span *ngIf="!isLoading">Prijavi se</span>
                  <div class="spinner" *ngIf="isLoading">
                    <div class="bounce1"></div>
                    <div class="bounce2"></div>
                    <div class="bounce3"></div>
                  </div>
                </button>
              </div>
            </form>
            
            <div class="divider">
              <span>ili</span>
            </div>
            
            <div class="demo-access">
              <div class="demo-card">
                <div class="demo-header">
                  <i class="bi bi-ticket-perforated"></i>
                  <span>Demo pristup</span>
                </div>
                <div class="demo-content">
                  <div class="demo-credentials">
                    <div class="credential">
                      <span class="label">Email:</span>
                      <span class="value">user&#64;gmail.com</span>
                    </div>
                    <div class="credential">
                      <span class="label">Lozinka:</span>
                      <span class="value">123</span>
                    </div>
                  </div>
                  <button class="btn-demo" (click)="popuniDemoPodatke()">
                    <i class="bi bi-lightning"></i>
                    <span>Brza prijava</span>
                  </button>
                </div>
              </div>
              
              <div class="register-prompt">
                <p>Nemate nalog?</p>
                <a routerLink="/registracija" class="btn-register-link">
                  <i class="bi bi-person-plus"></i>
                  <span>Registruj se</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div class="login-footer">
          <a routerLink="/" class="back-link">
            <i class="bi bi-arrow-left"></i>
            <span>Nazad na početnu</span>
          </a>
        </div>
      </div>
      
      <!-- Animated elements -->
      <div class="floating-elements">
        <div class="floating-element e1"></div>
        <div class="floating-element e2"></div>
        <div class="floating-element e3"></div>
        <div class="floating-element e4"></div>
      </div>
    </div>
  `,
  styles: [`
    /* Login page container */
    .login-container {
      min-height: 100vh;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-darker);
      position: relative;
      overflow: hidden;
      padding: 2rem;
    }
    
    /* Background elements */
    .login-backdrop {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at 30% 30%, rgba(108, 99, 255, 0.08), transparent 60%),
                  radial-gradient(circle at 70% 70%, rgba(44, 204, 228, 0.08), transparent 60%);
      z-index: 0;
    }
    
    /* Floating elements for visual interest */
    .floating-elements {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    }
    
    .floating-element {
      position: absolute;
      border-radius: 50%;
      opacity: 0.3;
      filter: blur(40px);
    }
    
    .e1 {
      top: 10%;
      left: 10%;
      width: 300px;
      height: 300px;
      background: var(--primary);
      animation: float 20s ease-in-out infinite alternate;
    }
    
    .e2 {
      bottom: 10%;
      right: 10%;
      width: 250px;
      height: 250px;
      background: var(--secondary);
      animation: float 15s ease-in-out infinite alternate-reverse;
    }
    
    .e3 {
      top: 50%;
      right: 20%;
      width: 180px;
      height: 180px;
      background: var(--accent);
      animation: float 18s ease-in-out infinite alternate;
    }
    
    .e4 {
      bottom: 30%;
      left: 15%;
      width: 200px;
      height: 200px;
      background: var(--primary-dark);
      animation: float 22s ease-in-out infinite alternate-reverse;
    }
    
    @keyframes float {
      0% { transform: translate(0, 0); }
      100% { transform: translate(50px, 50px); }
    }
    
    /* Login card wrapper */
    .login-card-wrapper {
      position: relative;
      z-index: 10;
      width: 100%;
      max-width: 480px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2rem;
    }
    
    /* Branding section */
    .login-branding {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 1rem;
    }
    
    .logo-container {
      position: relative;
      width: 80px;
      height: 80px;
      margin-bottom: 1rem;
    }
    
    .logo-icon {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-gradient-accent);
      border-radius: 20px;
      box-shadow: var(--shadow-glow);
      color: white;
      font-size: 2.5rem;
      transform: rotate(-5deg);
      transition: transform 0.3s ease;
    }
    
    .logo-icon:hover {
      transform: rotate(0) scale(1.05);
    }
    
    .brand-name {
      font-family: 'Syne', sans-serif;
      font-size: 2.5rem;
      font-weight: 800;
      color: var(--text-primary);
      margin: 0;
      letter-spacing: -0.5px;
    }
    
    .version {
      color: var(--primary);
      font-weight: 900;
    }
    
    /* Login card */
    .login-card {
      width: 100%;
      background: var(--bg-card);
      border-radius: var(--radius-lg);
      border: 1px solid var(--glass-border);
      box-shadow: var(--shadow-lg);
      overflow: hidden;
      position: relative;
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      animation: cardAppear 0.6s ease-out forwards;
    }
    
    @keyframes cardAppear {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .card-glow {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 4px;
      background: var(--bg-gradient-accent);
      box-shadow: 0 0 20px rgba(108, 99, 255, 0.7);
    }
    
    .card-content {
      padding: 2.5rem;
    }
    
    /* Login title */
    .login-title {
      font-family: 'Syne', sans-serif;
      font-size: 2rem;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 2rem;
      text-align: center;
      position: relative;
    }
    
    .login-title::after {
      content: '';
      position: absolute;
      bottom: -10px;
      left: 50%;
      transform: translateX(-50%);
      width: 50px;
      height: 3px;
      background: var(--primary);
      border-radius: 3px;
    }
    
    /* Form styling */
    .form-group {
      margin-bottom: 1.8rem;
    }
    
    .form-label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--text-secondary);
      margin-bottom: 0.7rem;
      font-weight: 500;
      font-size: 1rem;
    }
    
    .form-label i {
      color: var(--primary);
      font-size: 1.1rem;
    }
    
    .input-wrapper {
      position: relative;
    }
    
    .form-control {
      width: 100%;
      padding: 1rem 1.2rem;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-md);
      color: var(--text-primary);
      font-size: 1rem;
      transition: var(--transition-normal);
    }
    
    .form-control:focus {
      outline: none;
      border-color: var(--primary);
      background: rgba(108, 99, 255, 0.05);
    }
    
    .input-focus-effect {
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 0;
      height: 2px;
      background: var(--primary);
      transition: var(--transition-normal);
      border-radius: 2px;
    }
    
    .form-control:focus + .input-focus-effect {
      width: 100%;
    }
    
    /* Error message */
    .error-message {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 1rem;
      background: rgba(255, 107, 107, 0.1);
      border: 1px solid rgba(255, 107, 107, 0.3);
      border-radius: var(--radius-md);
      color: var(--accent);
      margin-bottom: 1.5rem;
      font-size: 0.9rem;
      animation: shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
    }
    
    @keyframes shake {
      10%, 90% { transform: translateX(-1px); }
      20%, 80% { transform: translateX(2px); }
      30%, 50%, 70% { transform: translateX(-3px); }
      40%, 60% { transform: translateX(3px); }
    }
    
    /* Form actions */
    .form-actions {
      margin-top: 2rem;
    }
    
    .btn-login {
      width: 100%;
      padding: 1rem;
      background: var(--bg-gradient-accent);
      border: none;
      border-radius: var(--radius-md);
      color: white;
      font-weight: 600;
      font-size: 1rem;
      cursor: pointer;
      transition: var(--transition-normal);
      position: relative;
      overflow: hidden;
      box-shadow: var(--shadow-sm);
    }
    
    .btn-login:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-glow);
    }
    
    .btn-login:disabled {
      opacity: 0.7;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }
    
    .btn-login::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
      transition: var(--transition-slow);
    }
    
    .btn-login:hover::before {
      left: 100%;
    }
    
    /* Loading spinner */
    .spinner {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 0.3rem;
    }
    
    .spinner > div {
      width: 8px;
      height: 8px;
      background-color: white;
      border-radius: 100%;
      display: inline-block;
      animation: bounce 1.4s infinite ease-in-out both;
    }
    
    .spinner .bounce1 {
      animation-delay: -0.32s;
    }
    
    .spinner .bounce2 {
      animation-delay: -0.16s;
    }
    
    @keyframes bounce {
      0%, 80%, 100% { transform: scale(0); }
      40% { transform: scale(1.0); }
    }
    
    /* Divider */
    .divider {
      display: flex;
      align-items: center;
      text-align: center;
      margin: 2rem 0;
      color: var(--text-muted);
      font-size: 0.9rem;
    }
    
    .divider::before,
    .divider::after {
      content: '';
      flex: 1;
      border-bottom: 1px solid var(--glass-border);
    }
    
    .divider::before {
      margin-right: 1rem;
    }
    
    .divider::after {
      margin-left: 1rem;
    }
    
    /* Demo access */
    .demo-access {
      animation: fadeIn 0.6s ease-out 0.3s both;
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }
    
    .demo-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-md);
      overflow: hidden;
    }
    
    .demo-header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 1rem;
      background: rgba(255, 255, 255, 0.03);
      border-bottom: 1px solid var(--glass-border);
      color: var(--text-secondary);
      font-weight: 600;
    }
    
    .demo-header i {
      color: var(--warning);
    }
    
    .demo-content {
      padding: 1.2rem;
    }
    
    .demo-credentials {
      margin-bottom: 1rem;
    }
    
    .credential {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.5rem;
      font-size: 0.9rem;
    }
    
    .credential .label {
      color: var(--text-muted);
    }
    
    .credential .value {
      color: var(--text-secondary);
      font-family: monospace;
      background: rgba(255, 255, 255, 0.05);
      padding: 0.2rem 0.5rem;
      border-radius: var(--radius-sm);
    }
    
    .btn-demo {
      width: 100%;
      padding: 0.8rem;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-md);
      color: var(--text-secondary);
      font-weight: 500;
      cursor: pointer;
      transition: var(--transition-normal);
    }
    
    .btn-demo:hover {
      background: rgba(255, 215, 0, 0.1);
      border-color: rgba(255, 215, 0, 0.3);
      color: var(--warning);
      transform: translateY(-2px);
    }
    
    .btn-demo i {
      font-size: 1.1rem;
    }
    
    /* Register prompt */
    .register-prompt {
      text-align: center;
      animation: fadeIn 0.6s ease-out 0.5s both;
    }
    
    .register-prompt p {
      color: var(--text-muted);
      margin-bottom: 1rem;
    }
    
    .btn-register-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.8rem 1.5rem;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-md);
      color: var(--text-secondary);
      font-weight: 500;
      cursor: pointer;
      transition: var(--transition-normal);
      text-decoration: none;
      width: 100%;
    }
    
    .btn-register-link:hover {
      background: rgba(108, 99, 255, 0.1);
      border-color: rgba(108, 99, 255, 0.3);
      color: var(--primary);
      transform: translateY(-2px);
    }
    
    /* Footer */
    .login-footer {
      margin-top: 1rem;
      text-align: center;
    }
    
    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--text-muted);
      font-size: 0.9rem;
      transition: var(--transition-fast);
    }
    
    .back-link:hover {
      color: var(--text-secondary);
      transform: translateX(-3px);
    }
    
    /* Responsive adjustments */
    @media (max-width: 576px) {
      .card-content {
        padding: 1.5rem;
      }
      
      .login-title {
        font-size: 1.8rem;
      }
      
      .brand-name {
        font-size: 2rem;
      }
    }
  `]
})
export class PrijavaKomponenta implements OnInit {
  email = '';
  lozinka = '';
  porukuGreske = '';
  isLoading = false;

  constructor(
    private autentifikacijaServis: AutentifikacijaServis,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Check if user is already logged in
    if (this.autentifikacijaServis.daLiJePrijavljen()) {
      this.router.navigate(['/']);
    }
  }

  posaljiFormu(): void {
    this.porukuGreske = '';
    this.isLoading = true;
    
    // Simulate network delay for better UX
    setTimeout(() => {
      if (this.autentifikacijaServis.prijaviKorisnika(this.email, this.lozinka)) {
        this.router.navigate(['/']);
      } else {
        this.porukuGreske = 'Neispravni pristupni podaci. Molimo pokušajte sa demo podacima.';
        this.isLoading = false;
      }
    }, 800);
  }

  popuniDemoPodatke(): void {
    // Use the same email as defined in the authentication service
    this.email = 'user@gmail.com'; // This is fine in TS code, only HTML templates need entities
    this.lozinka = '123';
    this.porukuGreske = '';
    
    // Auto-submit after a short delay
    setTimeout(() => this.posaljiFormu(), 300);
  }
}