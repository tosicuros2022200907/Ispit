import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Korisnik } from '../modeli/film.interfejs';

export interface KorisnikProfil extends Korisnik {
  ime?: string;
  datumRegistracije?: string;
  slika?: string;
  omiljeniZanrovi?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class AutentifikacijaServis {
  // Use plain text for email addresses, not HTML entities
  private static readonly DEMO_EMAIL = 'user@gmail.com';
  private static readonly DEMO_LOZINKA = '123';
  
  private korisnikSubject = new BehaviorSubject<KorisnikProfil | null>(this.dohvatiSacuvanogKorisnika());
  private registrovaniKorisniciKey = 'registrovaniKorisnici';
  
  constructor() {
    // Initialize demo user if not exists
    this.inicijalizujDemoKorisnika();
  }

  // Dohvati trenutnog korisnika kao Observable
  dohvatiKorisnika$(): Observable<KorisnikProfil | null> {
    return this.korisnikSubject.asObservable();
  }
  
  // Dohvati trenutnog korisnika direktno
  dohvatiKorisnika(): KorisnikProfil | null {
    return this.korisnikSubject.getValue();
  }

  // Prijavi korisnika
  prijaviKorisnika(email: string, lozinka: string): boolean {
    // Check for demo user
    if (email === AutentifikacijaServis.DEMO_EMAIL && lozinka === AutentifikacijaServis.DEMO_LOZINKA) {
      const demoKorisnik = this.dohvatiKorisnikaPoEmailu(email);
      if (demoKorisnik) {
        demoKorisnik.prijavljen = true;
        localStorage.setItem('korisnik', JSON.stringify(demoKorisnik));
        this.korisnikSubject.next(demoKorisnik);
        return true;
      }
    }
    
    // Check for registered users
    const korisnici = this.dohvatiRegistrovaneKorisnike();
    const korisnik = korisnici.find(k => k.email === email);
    
    if (korisnik && this.proveriLozinku(korisnik, lozinka)) {
      korisnik.prijavljen = true;
      localStorage.setItem('korisnik', JSON.stringify(korisnik));
      this.korisnikSubject.next(korisnik);
      return true;
    }
    
    return false;
  }
  
  // Registruj novog korisnika
  registrujKorisnika(ime: string, email: string, lozinka: string): boolean {
    // Check if user already exists
    const korisnici = this.dohvatiRegistrovaneKorisnike();
    if (korisnici.some(k => k.email === email)) {
      return false; // User already exists
    }
    
    // Create new user
    const noviKorisnik: KorisnikProfil = {
      email,
      ime,
      prijavljen: true,
      datumRegistracije: new Date().toISOString(),
      omiljeniZanrovi: []
    };
    
    // Store password hash (in a real app, this would be hashed)
    this.sacuvajLozinku(noviKorisnik, lozinka);
    
    // Add to registered users
    korisnici.push(noviKorisnik);
    localStorage.setItem(this.registrovaniKorisniciKey, JSON.stringify(korisnici));
    
    // Log in the new user
    localStorage.setItem('korisnik', JSON.stringify(noviKorisnik));
    this.korisnikSubject.next(noviKorisnik);
    
    return true;
  }

  // Odjavi korisnika
  odjaviKorisnika(): void {
    localStorage.removeItem('korisnik');
    this.korisnikSubject.next(null);
  }
  
  // Ažuriraj profil korisnika
  azurirajProfil(profil: Partial<KorisnikProfil>): boolean {
    const trenutniKorisnik = this.dohvatiKorisnika();
    if (!trenutniKorisnik) return false;
    
    // Update current user
    const azuriraniKorisnik = { ...trenutniKorisnik, ...profil };
    localStorage.setItem('korisnik', JSON.stringify(azuriraniKorisnik));
    this.korisnikSubject.next(azuriraniKorisnik);
    
    // Update in registered users list
    const korisnici = this.dohvatiRegistrovaneKorisnike();
    const index = korisnici.findIndex(k => k.email === trenutniKorisnik.email);
    if (index !== -1) {
      korisnici[index] = { ...korisnici[index], ...profil };
      localStorage.setItem(this.registrovaniKorisniciKey, JSON.stringify(korisnici));
    }
    
    return true;
  }

  // Proveri da li je korisnik prijavljen
  daLiJePrijavljen(): boolean {
    const korisnik = this.dohvatiSacuvanogKorisnika();
    return korisnik?.prijavljen || false;
  }

  // Privatna metoda za dohvatanje sačuvanog korisnika
  private dohvatiSacuvanogKorisnika(): KorisnikProfil | null {
    const sacuvani = localStorage.getItem('korisnik');
    return sacuvani ? JSON.parse(sacuvani) : null;
  }
  
  // Dohvati sve registrovane korisnike
  private dohvatiRegistrovaneKorisnike(): KorisnikProfil[] {
    const korisnici = localStorage.getItem(this.registrovaniKorisniciKey);
    return korisnici ? JSON.parse(korisnici) : [];
  }
  
  // Dohvati korisnika po emailu
  private dohvatiKorisnikaPoEmailu(email: string): KorisnikProfil | null {
    const korisnici = this.dohvatiRegistrovaneKorisnike();
    return korisnici.find(k => k.email === email) || null;
  }
  
  // Inicijalizuj demo korisnika ako ne postoji
  private inicijalizujDemoKorisnika(): void {
    const korisnici = this.dohvatiRegistrovaneKorisnike();
    if (!korisnici.some(k => k.email === AutentifikacijaServis.DEMO_EMAIL)) {
      const demoKorisnik: KorisnikProfil = {
        email: AutentifikacijaServis.DEMO_EMAIL,
        ime: 'Demo Korisnik',
        prijavljen: false,
        datumRegistracije: new Date().toISOString(),
        slika: 'https://i.pravatar.cc/300',
        omiljeniZanrovi: ['Akcija', 'Sci-Fi', 'Komedija']
      };
      
      // Store demo password
      this.sacuvajLozinku(demoKorisnik, AutentifikacijaServis.DEMO_LOZINKA);
      
      korisnici.push(demoKorisnik);
      localStorage.setItem(this.registrovaniKorisniciKey, JSON.stringify(korisnici));
    }
  }
  
  // U realnoj aplikaciji, ovo bi bilo hashiranje lozinke
  private sacuvajLozinku(korisnik: KorisnikProfil, lozinka: string): void {
    // In a real app, this would use a proper hashing algorithm
    // For demo purposes, we'll store it in localStorage with a simple key
    localStorage.setItem(`lozinka_${korisnik.email}`, lozinka);
  }
  
  // Proveri lozinku
  private proveriLozinku(korisnik: KorisnikProfil, lozinka: string): boolean {
    const sacuvanaLozinka = localStorage.getItem(`lozinka_${korisnik.email}`);
    return sacuvanaLozinka === lozinka;
  }
}