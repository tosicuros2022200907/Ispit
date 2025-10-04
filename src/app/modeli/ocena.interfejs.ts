export interface Ocena {
  id?: string;
  filmId: number;
  korisnikEmail: string;
  ocena: number; // 1-5 stars
  komentar?: string;
  datumKreiranja: string;
}

export interface FilmStatistika {
  ukupnoOcena: number;
  prosecnaOcena: number;
  brojKomentara: number;
}
