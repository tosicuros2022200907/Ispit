import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-student-zone',
  standalone: true,
  imports: [CommonModule, RouterModule],
  styleUrls: ['./student-zone.styles.css'],
  template: `
    <div class="student-zone-page">
      <!-- Hero sekcija -->
      <section class="student-hero-section">
        <div class="container">
          <div class="row align-items-center">
            <div class="col-lg-6 hero-content">
              <div class="student-badge">
                <i class="bi bi-mortarboard-fill"></i>
                <span>Ekskluzivno za studente</span>
              </div>
              <h1 class="student-title">Student Zona</h1>
              <p class="student-subtitle">Specijalni popusti, događaji i pogodnosti samo za studente. Pokaži indeks i uživaj u svim prednostima koje ti Studentski Cinema nudi.</p>
              
              <div class="student-cta">
                <a href="#popusti" class="btn btn-primary btn-lg">
                  <i class="bi bi-ticket-perforated me-2"></i> Pogledaj popuste
                </a>
                <a href="#dogadjaji" class="btn btn-outline-light btn-lg">
                  <i class="bi bi-calendar-event me-2"></i> Studentski događaji
                </a>
              </div>
            </div>
            
            <div class="col-lg-6">
              <div class="student-hero-image">
                <img src="https://images.unsplash.com/photo-1529798856831-427dfd0a1ab1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Studenti u bioskopu" class="img-fluid rounded-4 shadow-lg">
                <div class="student-card">
                  <div class="student-card-header">
                    <i class="bi bi-mortarboard-fill"></i>
                    <span>Studentska kartica</span>
                  </div>
                  <div class="student-card-body">
                    <div class="student-card-photo">
                      <i class="bi bi-person-circle"></i>
                    </div>
                    <div class="student-card-info">
                      <h4>Student</h4>
                      <p>Pokaži svoju studentsku karticu i ostvari popuste</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Sekcija sa popustima -->
      <section id="popusti" class="student-benefits-section">
        <div class="container">
          <div class="section-header text-center">
            <h2 class="section-title">Studentski popusti</h2>
            <p class="section-subtitle">Uživaj u filmovima po pristupačnijim cenama</p>
          </div>
          
          <div class="row g-4 mt-4">
            <div class="col-md-6 col-lg-4">
              <div class="benefit-card">
                <div class="benefit-icon">
                  <i class="bi bi-ticket-perforated-fill"></i>
                </div>
                <h3 class="benefit-title">30% popusta</h3>
                <p class="benefit-description">Na sve projekcije od ponedeljka do četvrtka uz pokazivanje indeksa ili studentske kartice.</p>
                <div class="benefit-tag">Ponedeljak - Četvrtak</div>
              </div>
            </div>
            
            <div class="col-md-6 col-lg-4">
              <div class="benefit-card">
                <div class="benefit-icon">
                  <i class="bi bi-cup-straw"></i>
                </div>
                <h3 class="benefit-title">2+1 gratis</h3>
                <p class="benefit-description">Na sve grickalice i pića uz studentsku karticu. Idealno za druženje sa prijateljima.</p>
                <div class="benefit-tag">Svaki dan</div>
              </div>
            </div>
            
            <div class="col-md-6 col-lg-4">
              <div class="benefit-card">
                <div class="benefit-icon">
                  <i class="bi bi-people-fill"></i>
                </div>
                <h3 class="benefit-title">Grupni popust</h3>
                <p class="benefit-description">20% popusta za grupe od 5 ili više studenata. Rezervišite karte unapred.</p>
                <div class="benefit-tag">Za grupe</div>
              </div>
            </div>
            
            <div class="col-md-6 col-lg-4">
              <div class="benefit-card">
                <div class="benefit-icon">
                  <i class="bi bi-calendar-week"></i>
                </div>
                <h3 class="benefit-title">Studentski utorak</h3>
                <p class="benefit-description">Svaki utorak je rezervisan za studentske projekcije po specijalnim cenama.</p>
                <div class="benefit-tag">Utorkom</div>
              </div>
            </div>
            
            <div class="col-md-6 col-lg-4">
              <div class="benefit-card">
                <div class="benefit-icon">
                  <i class="bi bi-gift-fill"></i>
                </div>
                <h3 class="benefit-title">Rođendanski poklon</h3>
                <p class="benefit-description">Besplatna karta za film po izboru na tvoj rođendan. Potrebna je prethodna registracija.</p>
                <div class="benefit-tag">Na rođendan</div>
              </div>
            </div>
            
            <div class="col-md-6 col-lg-4">
              <div class="benefit-card">
                <div class="benefit-icon">
                  <i class="bi bi-star-fill"></i>
                </div>
                <h3 class="benefit-title">Loyalty program</h3>
                <p class="benefit-description">Skupljaj bodove sa svakom kupovinom i ostvari dodatne popuste i nagrade.</p>
                <div class="benefit-tag">Stalna pogodnost</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Sekcija sa događajima -->
      <section id="dogadjaji" class="student-events-section">
        <div class="container">
          <div class="section-header text-center">
            <h2 class="section-title">Studentski događaji</h2>
            <p class="section-subtitle">Posebni događaji organizovani za studentsku zajednicu</p>
          </div>
          
          <div class="timeline">
            <div class="timeline-item">
              <div class="timeline-date">
                <div class="date-inner">
                  <div class="day">15</div>
                  <div class="month">OKT</div>
                </div>
              </div>
              <div class="timeline-content">
                <div class="event-card">
                  <div class="event-image">
                    <img src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Filmski maraton" class="img-fluid">
                    <div class="event-badge">Specijalni događaj</div>
                  </div>
                  <div class="event-content">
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
                      <div class="event-detail">
                        <i class="bi bi-cash"></i>
                        <span>500 din za studente</span>
                      </div>
                    </div>
                    <a href="#" class="btn btn-primary mt-3">Rezerviši</a>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="timeline-item">
              <div class="timeline-date">
                <div class="date-inner">
                  <div class="day">22</div>
                  <div class="month">OKT</div>
                </div>
              </div>
              <div class="timeline-content">
                <div class="event-card">
                  <div class="event-image">
                    <img src="https://images.unsplash.com/photo-1594909122845-11baa439b7bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Studentsko veče" class="img-fluid">
                    <div class="event-badge student-badge-sm">Studentski događaj</div>
                  </div>
                  <div class="event-content">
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
                      <div class="event-detail">
                        <i class="bi bi-cash"></i>
                        <span>Besplatno za studente</span>
                      </div>
                    </div>
                    <a href="#" class="btn btn-primary mt-3">Rezerviši</a>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="timeline-item">
              <div class="timeline-date">
                <div class="date-inner">
                  <div class="day">29</div>
                  <div class="month">OKT</div>
                </div>
              </div>
              <div class="timeline-content">
                <div class="event-card">
                  <div class="event-image">
                    <img src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Premijera filma" class="img-fluid">
                    <div class="event-badge premiere-badge">Premijera</div>
                  </div>
                  <div class="event-content">
                    <h3 class="event-title">Premijera: "Poslednji let"</h3>
                    <p class="event-description">Ekskluzivna premijera novog domaćeg filma uz prisustvo glumačke ekipe. Studentska cena ulaznica.</p>
                    <div class="event-details">
                      <div class="event-detail">
                        <i class="bi bi-clock"></i>
                        <span>20:00</span>
                      </div>
                      <div class="event-detail">
                        <i class="bi bi-geo-alt"></i>
                        <span>VIP Sala</span>
                      </div>
                      <div class="event-detail">
                        <i class="bi bi-cash"></i>
                        <span>400 din za studente</span>
                      </div>
                    </div>
                    <a href="#" class="btn btn-primary mt-3">Rezerviši</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Sekcija sa studentskim klubom -->
      <section class="student-club-section">
        <div class="container">
          <div class="row align-items-center">
            <div class="col-lg-6 mb-5 mb-lg-0">
              <div class="club-content">
                <div class="section-badge">Pridruži se</div>
                <h2 class="section-title">Studentski filmski klub</h2>
                <p class="section-description">Postani član našeg studentskog filmskog kluba i uživaj u ekskluzivnim pogodnostima, diskusijama o filmovima i specijalnim projekcijama.</p>
                
                <div class="club-features">
                  <div class="club-feature">
                    <i class="bi bi-chat-square-text"></i>
                    <span>Nedeljne diskusije o filmovima</span>
                  </div>
                  <div class="club-feature">
                    <i class="bi bi-camera-reels"></i>
                    <span>Radionice filmske produkcije</span>
                  </div>
                  <div class="club-feature">
                    <i class="bi bi-people"></i>
                    <span>Upoznaj druge filmske entuzijaste</span>
                  </div>
                  <div class="club-feature">
                    <i class="bi bi-award"></i>
                    <span>Učestvuj u studentskim filmskim festivalima</span>
                  </div>
                </div>
                
                <a href="#" class="btn btn-primary mt-4">
                  <i class="bi bi-person-plus-fill me-2"></i> Učlani se
                </a>
              </div>
            </div>
            
            <div class="col-lg-6">
              <div class="club-image">
                <img src="https://images.unsplash.com/photo-1542204165-65bf26472b9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Studentski filmski klub" class="img-fluid rounded-4 shadow-lg">
                <div class="club-members">
                  <div class="members-avatars">
                    <div class="member-avatar"><i class="bi bi-person-fill"></i></div>
                    <div class="member-avatar"><i class="bi bi-person-fill"></i></div>
                    <div class="member-avatar"><i class="bi bi-person-fill"></i></div>
                    <div class="member-avatar">+</div>
                  </div>
                  <div class="members-text">
                    <strong>120+ članova</strong>
                    <span>se već pridružilo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Sekcija za prijavu -->
      <section class="student-signup-section">
        <div class="container">
          <div class="signup-container">
            <div class="row align-items-center">
              <div class="col-lg-7 mb-4 mb-lg-0">
                <h2 class="signup-title">Registruj se za studentske popuste</h2>
                <p class="signup-description">Popuni formu, priloži skeniran indeks ili studentsku karticu i počni da koristiš sve studentske pogodnosti.</p>
              </div>
              
              <div class="col-lg-5">
                <a href="#" class="btn btn-light btn-lg w-100">
                  <i class="bi bi-person-plus-fill me-2"></i> Registruj se
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `
})
export class StudentZonaKomponenta {
  constructor() {}
}
