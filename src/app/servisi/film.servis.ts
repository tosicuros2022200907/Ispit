import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { Film } from '../modeli/film.interfejs';

@Injectable({
  providedIn: 'root'
})
export class FilmServis {
  private apiUrl = 'https://movie.pequla.com/api/movie';
  private sacuvaniFilmoviSubject = new BehaviorSubject<Film[]>(this.dohvatiSacuvaneFilmove());
  
  constructor(private http: HttpClient) {}

  // Dohvati sve filmove sa API-ja
  dohvatiFilmove(): Observable<Film[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map((response: any[]) => {
        return response.map(item => this.mapirajFilm(item));
      })
    );
  }

  // Mapira API odgovor u Film interfejs
  private mapirajFilm(item: any): Film {
    // Izdvajanje žanrova kao niz
    const zanroviNiz = item.movieGenres?.map((g: any) => g.genre.name) || [];
    
    // Izdvajanje glumaca kao niz
    const glumciNiz = item.movieActors?.map((a: any) => a.actor.name) || [];
    
    // Godina izdanja
    const godina = new Date(item.startDate).getFullYear();
    
    // Režiser
    const reziser = item.director?.name || 'Nepoznat';
    
    // Generisanje nasumične ocene sa preciznošću od pola zvezdice (1, 1.5, 2, 2.5, itd.)
    const randomRating = Math.floor(Math.random() * 9 + 2) / 2; // Vrednosti od 1 do 5 sa korakom 0.5

    return {
      id: item.movieId,
      title: item.title,
      description: item.description || item.shortDescription || '',
      image: item.poster || '',
      director: reziser,
      year: godina,
      duration: item.runTime || 0,
      genre: zanroviNiz.join(', ') || 'Nepoznat',
      rating: randomRating,
      cast: glumciNiz,
      
      // Dodatna polja za napredne filtere
      zanrovi: zanroviNiz,
      godina: godina,
      reziser: reziser,
      glumci: glumciNiz,
      
      // Inicijalne vrednosti za ocene i komentare
      ratingCount: Math.floor(Math.random() * 50) + 5, // Nasumičan broj ocena između 5 i 54
      commentCount: Math.floor(Math.random() * 20) // Nasumičan broj komentara između 0 i 19
    };
  }

  // Dohvati film po ID-u
  dohvatiFilmPoId(id: number): Observable<Film> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(response => this.mapirajFilm(response))
    );
  }

  // Dohvati sačuvane filmove iz localStorage
  dohvatiSacuvaneFilmove(): Film[] {
    const sacuvani = localStorage.getItem('sacuvaniFilmovi');
    return sacuvani ? JSON.parse(sacuvani) : [];
  }

  // Observable za sačuvane filmove
  dohvatiSacuvaneFilmove$(): Observable<Film[]> {
    return this.sacuvaniFilmoviSubject.asObservable();
  }

  // Sačuvaj film
  sacuvajFilm(film: Film): void {
    const sacuvaniFilmovi = this.dohvatiSacuvaneFilmove();
    if (!sacuvaniFilmovi.find(f => f.id === film.id)) {
      sacuvaniFilmovi.push(film);
      localStorage.setItem('sacuvaniFilmovi', JSON.stringify(sacuvaniFilmovi));
      this.sacuvaniFilmoviSubject.next(sacuvaniFilmovi);
    }
  }

  // Ukloni film iz sačuvanih
  ukloniFilm(filmId: number): void {
    const sacuvaniFilmovi = this.dohvatiSacuvaneFilmove().filter(f => f.id !== filmId);
    localStorage.setItem('sacuvaniFilmovi', JSON.stringify(sacuvaniFilmovi));
    this.sacuvaniFilmoviSubject.next(sacuvaniFilmovi);
  }

  // Proveri da li je film sačuvan
  daLiJeFilmSacuvan(filmId: number): boolean {
    return this.dohvatiSacuvaneFilmove().some(f => f.id === filmId);
  }
}