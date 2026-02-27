import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LanguageSwitcherComponent } from './components/language-switcher.component';
import { TranslatePipe } from './i18n/translate.pipe';
import { LocalizationService } from './i18n/localization.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, LanguageSwitcherComponent, TranslatePipe],
  template: `
    <div class="app-container">
      <nav class="navbar">
        <div class="nav-content">
          <div class="logo">
            🚂 {{ 'app.title' | translate }}
          </div>
          <div class="nav-links">
            <a routerLink="/" class="nav-link">{{ 'app.home' | translate }}</a>
            <a routerLink="/my-bookings" class="nav-link">{{ 'app.myBookings' | translate }}</a>
            <a href="#" class="nav-link">{{ 'app.contact' | translate }}</a>
          </div>
          <app-language-switcher></app-language-switcher>
        </div>
      </nav>

      <main class="main-content">
        <router-outlet></router-outlet>
      </main>

      <footer class="footer">
        <div class="footer-content">
          <p>&copy; 2024 {{ 'app.title' | translate }}. All rights reserved.</p>
          <div class="footer-links">
            <a href="#">Privacy Policy</a>
            <span>|</span>
            <a href="#">Terms & Conditions</a>
            <span>|</span>
            <a href="#">{{ 'app.contact' | translate }}</a>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background: #f5f5f5;
    }

    .navbar {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 0;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .nav-content {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
      padding: 15px 20px;
      flex-wrap: wrap;
    }

    .logo {
      font-size: 1.5em;
      font-weight: bold;
      cursor: pointer;
      white-space: nowrap;
    }

    .nav-links {
      display: flex;
      gap: 20px;
      flex: 1;
      justify-content: center;
    }

    .nav-link {
      color: white;
      text-decoration: none;
      font-weight: 500;
      transition: opacity 0.3s ease;
      white-space: nowrap;
    }

    .nav-link:hover {
      opacity: 0.8;
    }

    .main-content {
      flex: 1;
      padding: 20px;
    }

    .footer {
      background: #333;
      color: white;
      text-align: center;
      padding: 30px 20px;
      margin-top: 40px;
    }

    .footer-content p {
      margin: 0 0 10px 0;
    }

    .footer-links {
      margin-top: 10px;
    }

    .footer-links a {
      color: #667eea;
      text-decoration: none;
      margin: 0 10px;
    }

    .footer-links a:hover {
      text-decoration: underline;
    }

    .footer-links span {
      color: white;
    }

    @media (max-width: 600px) {
      .nav-content {
        flex-direction: column;
        gap: 15px;
      }

      .logo {
        font-size: 1.2em;
      }

      .nav-links {
        gap: 15px;
        font-size: 0.9em;
      }
    }
  `]
})
export class AppComponent {
  title = 'train-reservation-system';
}
