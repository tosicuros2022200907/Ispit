export interface Film {
  id: number;
  title: string;
  description: string;
  image: string;
  director: string;
  year: number;
  duration: number;
  genre: string;
  rating: number;
  cast?: string[];
  plot?: string;
  userRating?: number; // Ocena trenutnog korisnika
  ratingCount?: number; // Ukupan broj ocena
  commentCount?: number; // Ukupan broj komentara
  
  // Dodatna polja za napredne filtere
  zanrovi?: string[]; // Žanrovi filma (može biti više)
  godina?: number; // Godina izdanja
  reziser?: string; // Režiser filma
  glumci?: string[]; // Glumci u filmu
}

export interface Korisnik {
  email: string;
  prijavljen: boolean;
}