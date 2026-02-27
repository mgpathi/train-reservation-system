import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '../i18n/translate.pipe';
import { LocalizationService } from '../i18n/localization.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  template: `
    <div class="home-container">
      <div class="hero-section">
        <h1>{{ 'home.title' | translate }}</h1>
        <p>{{ 'home.subtitle' | translate }}</p>
      </div>

      <div class="search-section">
        <h2>{{ 'home.searchTitle' | translate }}</h2>
        <form (ngSubmit)="onSearch()" class="search-form">
          <div class="form-group">
            <label for="from">{{ 'home.from' | translate }}</label>
            <input
              type="text"
              id="from"
              [(ngModel)]="searchData.from"
              name="from"
              [placeholder]="'home.fromPlaceholder' | translate"
              required
            />
          </div>

          <div class="form-group">
            <label for="to">{{ 'home.to' | translate }}</label>
            <input
              type="text"
              id="to"
              [(ngModel)]="searchData.to"
              name="to"
              [placeholder]="'home.toPlaceholder' | translate"
              required
            />
          </div>

          <div class="form-group">
            <label for="date">{{ 'home.date' | translate }}</label>
            <input
              type="date"
              id="date"
              [(ngModel)]="searchData.date"
              name="date"
              required
            />
          </div>

          <div class="form-group">
            <label for="passengers">{{ 'home.passengers' | translate }}</label>
            <input
              type="number"
              id="passengers"
              [(ngModel)]="searchData.passengers"
              name="passengers"
              min="1"
              max="6"
              required
            />
          </div>

          <button type="submit" class="btn-search">{{ 'home.searchButton' | translate }}</button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .hero-section {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 60px 20px;
      border-radius: 10px;
      text-align: center;
      margin-bottom: 40px;
    }

    .hero-section h1 {
      font-size: 2.5em;
      margin-bottom: 10px;
    }

    .hero-section p {
      font-size: 1.2em;
    }

    .search-section {
      background: white;
      padding: 30px;
      border-radius: 10px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .search-section h2 {
      color: #333;
      margin-bottom: 20px;
    }

    .search-form {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      align-items: flex-end;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    .form-group label {
      font-weight: bold;
      margin-bottom: 8px;
      color: #555;
    }

    .form-group input,
    .form-group select {
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 5px;
      font-size: 1em;
    }

    .form-group input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 5px rgba(102, 126, 234, 0.3);
    }

    .btn-search {
      padding: 10px 30px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-size: 1.1em;
      font-weight: bold;
      transition: transform 0.3s ease;
    }

    .btn-search:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }
  `]
})
export class HomeComponent implements OnInit {
  searchData = {
    from: '',
    to: '',
    date: '',
    passengers: 1
  };

  constructor(private router: Router) {}

  ngOnInit() {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('date') as HTMLInputElement;
    if (dateInput) {
      dateInput.min = today;
    }
  }

  onSearch() {
    if (this.searchData.from && this.searchData.to && this.searchData.date && this.searchData.passengers) {
      this.router.navigate(['/trains'], {
        queryParams: {
          from: this.searchData.from,
          to: this.searchData.to,
          date: this.searchData.date,
          passengers: this.searchData.passengers
        }
      });
    }
  }
}
