import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Rezervacija, TerminProjekcije } from '../modeli/rezervacija.interfejs';
import { AutentifikacijaServis } from './autentifikacija.servis';
// Using a simple ID generator since uuid module might not be installed
function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
}

@Injectable({
  providedIn: 'root'
})
export class RezervacijaServis {
  private rezervacijeKey = 'rezervacije';
  private terminiKey = 'termini_projekcija';
  private rezervacijeSubject = new BehaviorSubject<Rezervacija[]>(this.dohvatiRezervacije());
  
  constructor(private autentifikacijaServis: AutentifikacijaServis) {
    // Inicijalizuj neke termine ako ne postoje
    if (!localStorage.getItem(this.terminiKey)) {
      this.inicijalizujTermine();
    }
  }

  // Dohvati sve rezervacije trenutnog korisnika
  dohvatiRezervacije(): Rezervacija[] {
    const sve = localStorage.getItem(this.rezervacijeKey);
    const rezervacije: Rezervacija[] = sve ? JSON.parse(sve) : [];
    
    const email = this.autentifikacijaServis.dohvatiKorisnika()?.email;
    if (!email) return [];
    
    return rezervacije.filter(r => r.korisnikEmail === email);
  }

  // Observable za rezervacije
  dohvatiRezervacije$(): Observable<Rezervacija[]> {
    return this.rezervacijeSubject.asObservable();
  }

  // Dohvati sve termine za određeni film
  dohvatiTermineZaFilm(filmId: number): Observable<TerminProjekcije[]> {
    const sviTermini = this.dohvatiSveTermine();
    return of(sviTermini.filter(t => t.filmId === filmId));
  }

  // Kreiraj novu rezervaciju
  kreirajRezervaciju(rezervacija: Omit<Rezervacija, 'id' | 'datumKreiranja' | 'status'>): Observable<Rezervacija> {
    const email = this.autentifikacijaServis.dohvatiKorisnika()?.email;
    if (!email) {
      throw new Error('Korisnik nije prijavljen');
    }

    const novaRezervacija: Rezervacija = {
      ...rezervacija,
      korisnikEmail: email,
      id: generateId(),
      datumKreiranja: new Date().toISOString(),
      status: 'potvrđena'
    };

    // Ažuriraj dostupna mesta u terminu
    this.azurirajDostupnaMesta(rezervacija.filmId, rezervacija.datum, rezervacija.vreme, rezervacija.brojMesta);

    // Sačuvaj rezervaciju
    const sve = this.dohvatiSveRezervacije();
    sve.push(novaRezervacija);
    localStorage.setItem(this.rezervacijeKey, JSON.stringify(sve));
    
    // Ažuriraj subject
    this.rezervacijeSubject.next(this.dohvatiRezervacije());
    
    return of(novaRezervacija);
  }

  // Otkaži rezervaciju
  otkaziRezervaciju(rezervacijaId: string): Observable<boolean> {
    const sve = this.dohvatiSveRezervacije();
    const rezervacija = sve.find(r => r.id === rezervacijaId);
    
    if (!rezervacija) {
      return of(false);
    }

    // Vrati mesta u termin
    this.azurirajDostupnaMesta(
      rezervacija.filmId, 
      rezervacija.datum, 
      rezervacija.vreme, 
      -rezervacija.brojMesta
    );

    // Ažuriraj status rezervacije
    rezervacija.status = 'otkazana';
    localStorage.setItem(this.rezervacijeKey, JSON.stringify(sve));
    
    // Ažuriraj subject
    this.rezervacijeSubject.next(this.dohvatiRezervacije());
    
    return of(true);
  }

  // Dohvati sve rezervacije (privatno)
  private dohvatiSveRezervacije(): Rezervacija[] {
    const sve = localStorage.getItem(this.rezervacijeKey);
    return sve ? JSON.parse(sve) : [];
  }

  // Dohvati sve termine (privatno)
  private dohvatiSveTermine(): TerminProjekcije[] {
    const svi = localStorage.getItem(this.terminiKey);
    return svi ? JSON.parse(svi) : [];
  }

  // Ažuriraj dostupna mesta u terminu
  private azurirajDostupnaMesta(filmId: number, datum: string, vreme: string, brojMesta: number): void {
    const termini = this.dohvatiSveTermine();
    const termin = termini.find(t => 
      t.filmId === filmId && 
      t.datum === datum && 
      t.vreme === vreme
    );
    
    if (termin) {
      termin.dostupnaMesta -= brojMesta;
      localStorage.setItem(this.terminiKey, JSON.stringify(termini));
    }
  }

  // Inicijalizuj neke termine za testiranje
  private inicijalizujTermine(): void {
    const danas = new Date();
    const sutra = new Date();
    sutra.setDate(danas.getDate() + 1);
    const prekosutra = new Date();
    prekosutra.setDate(danas.getDate() + 2);

    const termini: TerminProjekcije[] = [];
    
    // Generiši termine za filmove sa ID 1-5
    for (let filmId = 1; filmId <= 5; filmId++) {
      // Danas
      termini.push(this.kreirajTermin(filmId, danas, '16:00', 'Sala 1'));
      termini.push(this.kreirajTermin(filmId, danas, '18:30', 'Sala 2'));
      termini.push(this.kreirajTermin(filmId, danas, '21:00', 'Sala 3'));
      
      // Sutra
      termini.push(this.kreirajTermin(filmId, sutra, '15:00', 'Sala 1'));
      termini.push(this.kreirajTermin(filmId, sutra, '17:30', 'Sala 2'));
      termini.push(this.kreirajTermin(filmId, sutra, '20:00', 'Sala 3'));
      
      // Prekosutra
      termini.push(this.kreirajTermin(filmId, prekosutra, '16:30', 'Sala 1'));
      termini.push(this.kreirajTermin(filmId, prekosutra, '19:00', 'Sala 2'));
      termini.push(this.kreirajTermin(filmId, prekosutra, '21:30', 'Sala 3'));
    }
    
    localStorage.setItem(this.terminiKey, JSON.stringify(termini));
  }

  // Pomoćna funkcija za kreiranje termina
  private kreirajTermin(filmId: number, datum: Date, vreme: string, sala: string): TerminProjekcije {
    return {
      id: generateId(),
      filmId,
      datum: datum.toISOString().split('T')[0],
      vreme,
      sala,
      dostupnaMesta: 50,
      ukupnoMesta: 50,
      cena: 400 + Math.floor(Math.random() * 200) // Cena između 400 i 600 dinara
    };
  }
}
