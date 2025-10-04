import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dogadjaji',
  standalone: true,
  imports: [CommonModule, RouterModule],
  styleUrls: ['./dogadjaji.styles.css'],
  template: `
    <div class="events-page">
      <!-- Hero sekcija -->
      <section class="events-hero-section">
        <div class="container">
          <div class="text-center">
            <h1 class="events-title">Događaji i specijalne projekcije</h1>
            <p class="events-subtitle">Otkrijte sve nadolazeće događaje, premijere i specijalne projekcije u Studentski Cinema</p>
          </div>
        </div>
      </section>
      
      <!-- Filter sekcija -->
      <section class="events-filter-section">
        <div class="container">
          <div class="filter-container">
            <div class="row align-items-center">
              <div class="col-md-4 mb-3 mb-md-0">
                <div class="filter-group">
                  <label>Filtriraj po kategoriji:</label>
                  <select class="form-select">
                    <option value="all" selected>Svi događaji</option>
                    <option value="premiere">Premijere</option>
                    <option value="student">Studentski događaji</option>
                    <option value="special">Specijalne projekcije</option>
                    <option value="festival">Festivali</option>
                  </select>
                </div>
              </div>
              
              <div class="col-md-4 mb-3 mb-md-0">
                <div class="filter-group">
                  <label>Filtriraj po mesecu:</label>
                  <select class="form-select">
                    <option value="all" selected>Svi meseci</option>
                    <option value="10">Oktobar 2025</option>
                    <option value="11">Novembar 2025</option>
                    <option value="12">Decembar 2025</option>
                  </select>
                </div>
              </div>
              
              <div class="col-md-4">
                <div class="search-container">
                  <input type="text" class="form-control" placeholder="Pretraži događaje...">
                  <button class="search-btn">
                    <i class="bi bi-search"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Događaji sekcija -->
      <section class="events-list-section">
        <div class="container">
          <div class="row g-4">
            <!-- Događaj 1 -->
            <div class="col-md-6 col-lg-4">
              <div class="event-card">
                <div class="event-date">
                  <div class="event-day">15</div>
                  <div class="event-month">OKT</div>
                </div>
                <div class="event-image">
                  <img src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Filmski maraton" class="img-fluid">
                </div>
                <div class="event-content">
                  <div class="event-badge">Specijalni događaj</div>
                  <h3 class="event-title">Maraton horor filmova</h3>
                  <p class="event-description">Cela noć straha uz najbolje horor filmove svih vremena. Spremite se za adrenalinski doživljaj!</p>
                  <div class="event-details">
                    <div class="event-detail">
                      <i class="bi bi-clock"></i>
                      <span>22:00 - 06:00</span>
                    </div>
                    <div class="event-detail">
                      <i class="bi bi-geo-alt"></i>
                      <span>Sala 1</span>
                    </div>
                  </div>
                  <a href="#" class="btn btn-primary mt-3">Rezerviši</a>
                </div>
              </div>
            </div>
            
            <!-- Događaj 2 -->
            <div class="col-md-6 col-lg-4">
              <div class="event-card">
                <div class="event-date">
                  <div class="event-day">22</div>
                  <div class="event-month">OKT</div>
                </div>
                <div class="event-image">
                  <img src="https://images.unsplash.com/photo-1594909122845-11baa439b7bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Studentsko veče" class="img-fluid">
                </div>
                <div class="event-content">
                  <div class="event-badge student-badge-sm">Studentski događaj</div>
                  <h3 class="event-title">Studentsko filmsko veče</h3>
                  <p class="event-description">Specijalno veče za studente uz projekciju pobedničkih filmova sa studentskog festivala.</p>
                  <div class="event-details">
                    <div class="event-detail">
                      <i class="bi bi-clock"></i>
                      <span>19:30</span>
                    </div>
                    <div class="event-detail">
                      <i class="bi bi-geo-alt"></i>
                      <span>Sala 2</span>
                    </div>
                  </div>
                  <a href="#" class="btn btn-primary mt-3">Rezerviši</a>
                </div>
              </div>
            </div>
            
            <!-- Događaj 3 -->
            <div class="col-md-6 col-lg-4">
              <div class="event-card">
                <div class="event-date">
                  <div class="event-day">29</div>
                  <div class="event-month">OKT</div>
                </div>
                <div class="event-image">
                  <img src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Premijera filma" class="img-fluid">
                </div>
                <div class="event-content">
                  <div class="event-badge premiere-badge">Premijera</div>
                  <h3 class="event-title">Premijera: "Poslednji let"</h3>
                  <p class="event-description">Ekskluzivna premijera novog domaćeg filma uz prisustvo glumačke ekipe.</p>
                  <div class="event-details">
                    <div class="event-detail">
                      <i class="bi bi-clock"></i>
                      <span>20:00</span>
                    </div>
                    <div class="event-detail">
                      <i class="bi bi-geo-alt"></i>
                      <span>VIP Sala</span>
                    </div>
                  </div>
                  <a href="#" class="btn btn-primary mt-3">Rezerviši</a>
                </div>
              </div>
            </div>
            
            <!-- Događaj 4 -->
            <div class="col-md-6 col-lg-4">
              <div class="event-card">
                <div class="event-date">
                  <div class="event-day">05</div>
                  <div class="event-month">NOV</div>
                </div>
                <div class="event-image">
                  <img src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Filmski festival" class="img-fluid">
                </div>
                <div class="event-content">
                  <div class="event-badge festival-badge">Festival</div>
                  <h3 class="event-title">Mini filmski festival</h3>
                  <p class="event-description">Trodnevni festival nezavisnih filmova iz celog sveta. Posebni gosti i diskusije nakon projekcija.</p>
                  <div class="event-details">
                    <div class="event-detail">
                      <i class="bi bi-clock"></i>
                      <span>5-7. novembar</span>
                    </div>
                    <div class="event-detail">
                      <i class="bi bi-geo-alt"></i>
                      <span>Sve sale</span>
                    </div>
                  </div>
                  <a href="#" class="btn btn-primary mt-3">Rezerviši</a>
                </div>
              </div>
            </div>
            
            <!-- Događaj 5 -->
            <div class="col-md-6 col-lg-4">
              <div class="event-card">
                <div class="event-date">
                  <div class="event-day">12</div>
                  <div class="event-month">NOV</div>
                </div>
                <div class="event-image">
                  <img src="https://images.unsplash.com/photo-1568876694728-451bbf694b83?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Filmska radionica" class="img-fluid">
                </div>
                <div class="event-content">
                  <div class="event-badge workshop-badge">Radionica</div>
                  <h3 class="event-title">Radionica filmske kritike</h3>
                  <p class="event-description">Naučite kako analizirati i pisati filmske kritike uz pomoć profesionalnih filmskih kritičara.</p>
                  <div class="event-details">
                    <div class="event-detail">
                      <i class="bi bi-clock"></i>
                      <span>17:00 - 20:00</span>
                    </div>
                    <div class="event-detail">
                      <i class="bi bi-geo-alt"></i>
                      <span>Konferencijska sala</span>
                    </div>
                  </div>
                  <a href="#" class="btn btn-primary mt-3">Rezerviši</a>
                </div>
              </div>
            </div>
            
            <!-- Događaj 6 -->
            <div class="col-md-6 col-lg-4">
              <div class="event-card">
                <div class="event-date">
                  <div class="event-day">20</div>
                  <div class="event-month">NOV</div>
                </div>
                <div class="event-image">
                  <img src="https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Retro veče" class="img-fluid">
                </div>
                <div class="event-content">
                  <div class="event-badge special-badge">Specijalna projekcija</div>
                  <h3 class="event-title">Retro filmsko veče</h3>
                  <p class="event-description">Uživajte u klasičnim filmovima iz 80-ih godina na velikom platnu. Kostimi su dobrodošli!</p>
                  <div class="event-details">
                    <div class="event-detail">
                      <i class="bi bi-clock"></i>
                      <span>19:00</span>
                    </div>
                    <div class="event-detail">
                      <i class="bi bi-geo-alt"></i>
                      <span>Sala 3</span>
                    </div>
                  </div>
                  <a href="#" class="btn btn-primary mt-3">Rezerviši</a>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Paginacija -->
          <div class="pagination-container mt-5">
            <nav aria-label="Page navigation">
              <ul class="pagination justify-content-center">
                <li class="page-item disabled">
                  <a class="page-link" href="#" tabindex="-1" aria-disabled="true">
                    <i class="bi bi-chevron-left"></i>
                  </a>
                </li>
                <li class="page-item active"><a class="page-link" href="#">1</a></li>
                <li class="page-item"><a class="page-link" href="#">2</a></li>
                <li class="page-item"><a class="page-link" href="#">3</a></li>
                <li class="page-item">
                  <a class="page-link" href="#">
                    <i class="bi bi-chevron-right"></i>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </section>
      
      <!-- Newsletter sekcija -->
      <section class="events-newsletter-section">
        <div class="container">
          <div class="newsletter-container">
            <div class="row align-items-center">
              <div class="col-lg-6 mb-4 mb-lg-0">
                <h2 class="newsletter-title">Ostani u toku sa svim događajima</h2>
                <p class="newsletter-description">Prijavi se na naš newsletter i budi prvi koji će saznati o novim događajima i specijalnim projekcijama.</p>
              </div>
              
              <div class="col-lg-6">
                <form class="newsletter-form">
                  <div class="input-group">
                    <input type="email" class="form-control" placeholder="Tvoja email adresa" aria-label="Email adresa">
                    <button class="btn btn-primary" type="button">
                      <i class="bi bi-send-fill me-2"></i> Prijavi se
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `
})
export class DogadjajiKomponenta {
  constructor() {}
}
