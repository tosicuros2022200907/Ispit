import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  styles: [`
    .footer {
      background-color: #0A0A0A;
      color: rgba(255, 255, 255, 0.7);
      padding: 4rem 0 1rem;
      position: relative;
      overflow: hidden;
    }
    
    .footer::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: url('https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80') center/cover;
      opacity: 0.05;
      z-index: 0;
    }
    
    .footer-content {
      position: relative;
      z-index: 1;
    }
    
    .footer-logo {
      display: flex;
      align-items: center;
      margin-bottom: 1.5rem;
    }
    
    .footer-logo-icon {
      font-size: 2rem;
      color: #E50914;
      margin-right: 10px;
    }
    
    .footer-logo-text {
      font-size: 1.5rem;
      font-weight: 800;
      background: linear-gradient(45deg, #E50914, #B81D24);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    .footer-description {
      margin-bottom: 1.5rem;
      max-width: 300px;
      line-height: 1.6;
    }
    
    .footer-social {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
    }
    
    .social-icon {
      width: 40px;
      height: 40px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 1.2rem;
      transition: all 0.3s ease;
    }
    
    .social-icon:hover {
      background: linear-gradient(45deg, #E50914, #B81D24);
      transform: translateY(-3px);
    }
    
    .footer-heading {
      color: white;
      font-size: 1.2rem;
      font-weight: 700;
      margin-bottom: 1.5rem;
      position: relative;
      padding-bottom: 0.8rem;
    }
    
    .footer-heading::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0;
      width: 40px;
      height: 3px;
      background: linear-gradient(90deg, #E50914, #B81D24);
      border-radius: 3px;
    }
    
    .footer-links {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    
    .footer-links li {
      margin-bottom: 0.8rem;
    }
    
    .footer-links a {
      color: rgba(255, 255, 255, 0.7);
      text-decoration: none;
      transition: all 0.3s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    
    .footer-links a:hover {
      color: #E50914;
      transform: translateX(5px);
    }
    
    .footer-links a i {
      font-size: 0.8rem;
      color: #E50914;
    }
    
    .contact-item {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      margin-bottom: 1rem;
    }
    
    .contact-icon {
      color: #E50914;
      font-size: 1.1rem;
      margin-top: 3px;
    }
    
    .footer-divider {
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      margin: 2rem 0;
    }
    
    .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }
    
    .footer-copyright {
      font-size: 0.9rem;
    }
    
    .footer-bottom-links {
      display: flex;
      gap: 1.5rem;
    }
    
    .footer-bottom-links a {
      color: rgba(255, 255, 255, 0.7);
      text-decoration: none;
      font-size: 0.9rem;
      transition: all 0.3s ease;
    }
    
    .footer-bottom-links a:hover {
      color: #E50914;
    }
    
    .premium-badge {
      display: inline-flex;
      align-items: center;
      background: rgba(255, 215, 0, 0.1);
      border: 1px solid rgba(255, 215, 0, 0.3);
      border-radius: 50px;
      padding: 5px 12px;
      font-size: 0.8rem;
      color: #FFD700;
      font-weight: 600;
      gap: 5px;
      margin-top: 1rem;
    }
    
    @media (max-width: 768px) {
      .footer-column {
        margin-bottom: 2rem;
      }
      
      .footer-bottom {
        flex-direction: column;
        text-align: center;
      }
    }
  `],
  template: `
    <footer class="footer">
      <div class="container footer-content">
        <div class="row">
          <div class="col-lg-4 footer-column">
            <div class="footer-logo">
              <i class="bi bi-film footer-logo-icon"></i>
              <div class="footer-logo-text">Cineplexx2.0</div>
            </div>
            <p class="footer-description">
              Tvoje premium mesto za vrhunske filmske doživljaje, inovativne projekcije i nezaboravne trenutke.
            </p>
            <div class="footer-social">
              <a href="#" class="social-icon"><i class="bi bi-facebook"></i></a>
              <a href="#" class="social-icon"><i class="bi bi-instagram"></i></a>
              <a href="#" class="social-icon"><i class="bi bi-twitter"></i></a>
              <a href="#" class="social-icon"><i class="bi bi-youtube"></i></a>
            </div>
          </div>
          
          <div class="col-md-4 col-lg-2 footer-column">
            <h4 class="footer-heading">Linkovi</h4>
            <ul class="footer-links">
              <li><a routerLink="/"><i class="bi bi-chevron-right"></i> Početna</a></li>
              <li><a routerLink="/filmovi"><i class="bi bi-chevron-right"></i> Repertoar</a></li>
              <li><a routerLink="/o-nama"><i class="bi bi-chevron-right"></i> O nama</a></li>
            </ul>
          </div>
          
          <div class="col-md-4 col-lg-2 footer-column">
            <h4 class="footer-heading">Korisno</h4>
            <ul class="footer-links">
              <li><a href="#"><i class="bi bi-chevron-right"></i> Često postavljana pitanja</a></li>
              <li><a href="#"><i class="bi bi-chevron-right"></i> Uslovi korišćenja</a></li>
              <li><a href="#"><i class="bi bi-chevron-right"></i> Politika privatnosti</a></li>
              <li><a href="#"><i class="bi bi-chevron-right"></i> Kako do nas</a></li>
              <li><a href="#"><i class="bi bi-chevron-right"></i> Kontakt</a></li>
            </ul>
          </div>
          
          <div class="col-md-4 col-lg-4 footer-column">
            <h4 class="footer-heading">Kontakt</h4>
            <div class="contact-item">
              <i class="bi bi-geo-alt contact-icon"></i>
              <div>Studentski trg 1, 11000 Beograd, Srbija</div>
            </div>
            <div class="contact-item">
              <i class="bi bi-telephone contact-icon"></i>
              <div>+381 11 123 4567</div>
            </div>
            <div class="contact-item">
              <i class="bi bi-envelope contact-icon"></i>
              <div>info@studentskicinema.com</div>
            </div>
            <div class="contact-item">
              <i class="bi bi-clock contact-icon"></i>
              <div>Radno vreme: 10:00 - 23:00, svaki dan</div>
            </div>
          </div>
        </div>
        
        <div class="footer-divider"></div>
        
        <div class="footer-bottom">
          <div class="footer-copyright">
            &copy; 2025 Cineplexx2.0. Sva prava zadržana.
          </div>
          <div class="footer-bottom-links">
            <a href="#">Uslovi korišćenja</a>
            <a href="#">Politika privatnosti</a>
            <a href="#">Kolačići</a>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterKomponenta {
  constructor() {}
}
