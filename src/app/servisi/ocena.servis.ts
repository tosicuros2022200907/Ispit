import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { Ocena, FilmStatistika } from '../modeli/ocena.interfejs';
import { AutentifikacijaServis } from './autentifikacija.servis';
// Using a simple ID generator since uuid module might not be installed
function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
}

@Injectable({
  providedIn: 'root'
})
export class OcenaServis {
  private oceneKey = 'ocene_filmova';
  private oceneSubject = new BehaviorSubject<Ocena[]>(this.dohvatiSveOcene());
  
  constructor(private autentifikacijaServis: AutentifikacijaServis) {}

  // Dohvati sve ocene
  dohvatiSveOcene(): Ocena[] {
    const sve = localStorage.getItem(this.oceneKey);
    return sve ? JSON.parse(sve) : [];
  }

  // Observable za sve ocene
  dohvatiSveOcene$(): Observable<Ocena[]> {
    return this.oceneSubject.asObservable();
  }

  // Dohvati ocene za određeni film
  dohvatiOceneZaFilm(filmId: number): Observable<Ocena[]> {
    return this.dohvatiSveOcene$().pipe(
      map(ocene => ocene.filter(o => o.filmId === filmId))
    );
  }

  // Dohvati statistiku ocena za film
  dohvatiStatistikuZaFilm(filmId: number): Observable<FilmStatistika> {
    return this.dohvatiOceneZaFilm(filmId).pipe(
      map(ocene => {
        if (ocene.length === 0) {
          return {
            ukupnoOcena: 0,
            prosecnaOcena: 0,
            brojKomentara: 0
          };
        }
        
        const ukupnoOcena = ocene.length;
        const sumaOcena = ocene.reduce((suma, ocena) => suma + ocena.ocena, 0);
        const prosecnaOcena = sumaOcena / ukupnoOcena;
        const brojKomentara = ocene.filter(o => o.komentar && o.komentar.trim().length > 0).length;
        
        return {
          ukupnoOcena,
          prosecnaOcena,
          brojKomentara
        };
      })
    );
  }

  // Dohvati ocenu korisnika za film
  dohvatiOcenuKorisnika(filmId: number): Observable<Ocena | null> {
    const email = this.autentifikacijaServis.dohvatiKorisnika()?.email;
    if (!email) {
      return of(null);
    }
    
    const ocene = this.dohvatiSveOcene();
    const ocena = ocene.find(o => o.filmId === filmId && o.korisnikEmail === email);
    
    return of(ocena || null);
  }

  // Dodaj ili ažuriraj ocenu
  dodajOcenu(filmId: number, ocena: number, komentar?: string): Observable<Ocena> {
    const email = this.autentifikacijaServis.dohvatiKorisnika()?.email;
    if (!email) {
      throw new Error('Korisnik nije prijavljen');
    }
    
    const sve = this.dohvatiSveOcene();
    const postojecaOcena = sve.find(o => o.filmId === filmId && o.korisnikEmail === email);
    
    if (postojecaOcena) {
      // Ažuriraj postojeću ocenu
      postojecaOcena.ocena = ocena;
      if (komentar !== undefined) {
        postojecaOcena.komentar = komentar;
      }
      localStorage.setItem(this.oceneKey, JSON.stringify(sve));
      this.oceneSubject.next(sve);
      return of(postojecaOcena);
    } else {
      // Dodaj novu ocenu
      const novaOcena: Ocena = {
        id: generateId(),
        filmId,
        korisnikEmail: email,
        ocena,
        komentar,
        datumKreiranja: new Date().toISOString()
      };
      
      sve.push(novaOcena);
      localStorage.setItem(this.oceneKey, JSON.stringify(sve));
      this.oceneSubject.next(sve);
      return of(novaOcena);
    }
  }

  // Obriši ocenu
  obrisiOcenu(ocenaId: string): Observable<boolean> {
    const sve = this.dohvatiSveOcene();
    const indeks = sve.findIndex(o => o.id === ocenaId);
    
    if (indeks === -1) {
      return of(false);
    }
    
    sve.splice(indeks, 1);
    localStorage.setItem(this.oceneKey, JSON.stringify(sve));
    this.oceneSubject.next(sve);
    
    return of(true);
  }
}
