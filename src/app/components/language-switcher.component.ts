import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LocalizationService, Language } from '../i18n/localization.service';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '../i18n/translate.pipe';

@Component({
  selector: 'app-language-switcher',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  template: `
    <div class="language-switcher">
      <label for="language-select">{{ 'Language' | translate }}:</label>
      <select
        id="language-select"
        [(ngModel)]="selectedLanguage"
        (change)="onLanguageChange()"
        class="language-select"
      >
        <option *ngFor="let lang of languages" [value]="lang.code">
          {{ lang.name }}
        </option>
      </select>
    </div>
  `,
  styles: [`
    .language-switcher {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 5px;
    }

    label {
      font-weight: 600;
      color: white;
      font-size: 0.9em;
    }

    .language-select {
      padding: 6px 12px;
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 4px;
      background: white;
      color: #333;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .language-select:hover {
      border-color: white;
      background: #f0f0f0;
    }

    .language-select:focus {
      outline: none;
      border-color: white;
      box-shadow: 0 0 5px rgba(255, 255, 255, 0.5);
    }
  `]
})
export class LanguageSwitcherComponent implements OnInit {
  selectedLanguage: Language = 'en';
  languages: Array<{ code: Language; name: string }> = [];

  constructor(private localizationService: LocalizationService) {}

  ngOnInit() {
    this.languages = this.localizationService.getAvailableLanguages();
    this.selectedLanguage = this.localizationService.getCurrentLanguage();
  }

  onLanguageChange() {
    this.localizationService.setLanguage(this.selectedLanguage);
  }
}
