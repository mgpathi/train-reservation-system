import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Language = 'en' | 'te';

@Injectable({
  providedIn: 'root'
})
export class LocalizationService {
  private currentLanguage = new BehaviorSubject<Language>('en');
  private translations: any = {
    'en': {},
    'te': {}
  };

  constructor() {
    this.loadTranslations();
    const savedLanguage = localStorage.getItem('app-language') as Language;
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'te')) {
      this.currentLanguage.next(savedLanguage);
    }
  }

  private async loadTranslations(): Promise<void> {
    try {
      const enResponse = await fetch('/assets/i18n/en.json');
      this.translations['en'] = await enResponse.json();
      
      const teResponse = await fetch('/assets/i18n/te.json');
      this.translations['te'] = await teResponse.json();
    } catch (error) {
      console.error('Error loading translations:', error);
    }
  }

  setLanguage(lang: Language): void {
    this.currentLanguage.next(lang);
    localStorage.setItem('app-language', lang);
  }

  getLanguage(): Observable<Language> {
    return this.currentLanguage.asObservable();
  }

  getCurrentLanguage(): Language {
    return this.currentLanguage.value;
  }

  translate(key: string): string {
    const lang = this.currentLanguage.value;
    const keys = key.split('.');
    let value = this.translations[lang];

    for (const k of keys) {
      if (value[k]) {
        value = value[k];
      } else {
        let fallback = this.translations['en'];
        for (const fk of keys) {
          if (fallback[fk]) {
            fallback = fallback[fk];
          } else {
            return key;
          }
        }
        return fallback;
      }
    }

    return value;
  }

  getAvailableLanguages(): Array<{ code: Language; name: string }> {
    return [
      { code: 'en', name: 'English' },
      { code: 'te', name: 'తెలుగు (Telugu)' }
    ];
  }
}