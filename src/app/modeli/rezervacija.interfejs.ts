export interface Rezervacija {
  id?: string;
  filmId: number;
  korisnikEmail: string;
  datum: string;
  vreme: string;
  brojMesta: number;
  status: 'potvrđena' | 'na čekanju' | 'otkazana';
  datumKreiranja: string;
}

export interface TerminProjekcije {
  id: string;
  filmId: number;
  datum: string;
  vreme: string;
  sala: string;
  dostupnaMesta: number;
  ukupnoMesta: number;
  cena: number;
}
