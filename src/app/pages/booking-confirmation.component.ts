import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TrainService } from '../services/train.service';
import { TranslatePipe } from '../i18n/translate.pipe';
import { Booking } from '../models/train.model';

@Component({
  selector: 'app-booking-confirmation',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  template: `
    <div class="confirmation-container">
      <div class="success-message">
        <div class="success-icon">✓</div>
        <h1>{{ 'confirmation.title' | translate }}</h1>
        <p>{{ 'confirmation.message' | translate }}</p>
      </div>

      <div *ngIf="booking" class="booking-details">
        <div class="detail-section">
          <h2>{{ 'confirmation.bookingReference' | translate }}</h2>
          <div class="booking-id">{{ booking.bookingId }}</div>
        </div>

        <div class="detail-section">
          <h2>{{ 'confirmation.journeyDetails' | translate }}</h2>
          <div class="detail-grid">
            <div class="detail-item">
              <span class="label">{{ 'confirmation.train' | translate }}:</span>
              <span class="value">{{ booking.trainName }}</span>
            </div>
            <div class="detail-item">
              <span class="label">{{ 'confirmation.fromLocation' | translate }}:</span>
              <span class="value">{{ booking.source }}</span>
            </div>
            <div class="detail-item">
              <span class="label">{{ 'confirmation.toLocation' | translate }}:</span>
              <span class="value">{{ booking.destination }}</span>
            </div>
            <div class="detail-item">
              <span class="label">{{ 'confirmation.date' | translate }}:</span>
              <span class="value">{{ booking.journeyDate }}</span>
            </div>
            <div class="detail-item">
              <span class="label">{{ 'confirmation.passengers' | translate }}:</span>
              <span class="value">{{ booking.passengers.length }}</span>
            </div>
            <div class="detail-item">
              <span class="label">{{ 'confirmation.totalAmount' | translate }}:</span>
              <span class="value amount">{{ 'common.rupee' | translate }} {{ booking.totalAmount }}</span>
            </div>
          </div>
        </div>

        <div class="detail-section">
          <h2>{{ 'confirmation.passengerList' | translate }}</h2>
          <div class="passengers-list">
            <div *ngFor="let passenger of booking.passengers; let idx = index" class="passenger-row">
              <span class="passenger-no">{{ idx + 1 }}.</span>
              <span class="passenger-name">{{ passenger.name }}</span>
              <span class="passenger-class">{{ passenger.seatClass }}</span>
              <span *ngIf="passenger.seatNumber" class="seat-no">{{ 'common.seatNo' | translate }}: {{ passenger.seatNumber }}</span>
            </div>
          </div>
        </div>

        <div class="important-info">
          <h3>{{ 'confirmation.importantInfo' | translate }}</h3>
          <ul>
            <li>{{ 'confirmation.info1' | translate }}</li>
            <li>{{ 'confirmation.info2' | translate }}</li>
            <li>{{ 'confirmation.info3' | translate }}</li>
            <li>{{ 'confirmation.info4' | translate }}</li>
            <li>{{ 'confirmation.info5' | translate }}</li>
          </ul>
        </div>
      </div>

      <div *ngIf="!booking" class="loading">
        {{ 'confirmation.loading' | translate }}
      </div>

      <div class="button-group">
        <button (click)="goHome()" class="btn-home">{{ 'confirmation.goHome' | translate }}</button>
        <button (click)="viewMyBookings()" class="btn-bookings">{{ 'confirmation.viewMyBookings' | translate }}</button>
      </div>
    </div>
  `,
  styles: [`
    .confirmation-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }

    .success-message {
      background: linear-gradient(135deg, #27ae60 0%, #229954 100%);
      color: white;
      padding: 40px;
      border-radius: 15px;
      text-align: center;
      margin-bottom: 40px;
      box-shadow: 0 4px 15px rgba(39, 174, 96, 0.3);
    }

    .success-icon {
      font-size: 4em;
      margin-bottom: 10px;
      animation: scaleIn 0.5s ease;
    }

    @keyframes scaleIn {
      from {
        transform: scale(0);
      }
      to {
        transform: scale(1);
      }
    }

    .success-message h1 {
      margin: 0;
      font-size: 2em;
    }

    .success-message p {
      margin: 10px 0 0 0;
      font-size: 1.1em;
    }

    .booking-details {
      display: flex;
      flex-direction: column;
      gap: 25px;
      margin-bottom: 30px;
    }

    .detail-section {
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 10px;
      padding: 20px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .detail-section h2 {
      color: #333;
      margin: 0 0 15px 0;
      padding-bottom: 10px;
      border-bottom: 2px solid #667eea;
    }

    .booking-id {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 20px;
      border-radius: 8px;
      font-size: 1.5em;
      font-weight: bold;
      text-align: center;
      letter-spacing: 2px;
    }

    .detail-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
    }

    .detail-item {
      display: flex;
      flex-direction: column;
      padding: 10px;
      background: #f9f9f9;
      border-radius: 5px;
    }

    .label {
      font-weight: bold;
      color: #666;
      font-size: 0.9em;
      margin-bottom: 5px;
    }

    .value {
      color: #333;
      font-size: 1.1em;
    }

    .amount {
      color: #27ae60;
      font-weight: bold;
    }

    .passengers-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .passenger-row {
      display: flex;
      align-items: center;
      padding: 12px;
      background: #f9f9f9;
      border-radius: 5px;
      border-left: 4px solid #667eea;
      gap: 15px;
    }

    .passenger-no {
      font-weight: bold;
      color: #667eea;
      min-width: 25px;
    }

    .passenger-name {
      flex: 1;
      color: #333;
      font-weight: 500;
    }

    .passenger-class {
      background: #e3f2fd;
      color: #1976d2;
      padding: 4px 8px;
      border-radius: 3px;
      font-size: 0.85em;
    }

    .seat-no {
      color: #27ae60;
      font-weight: bold;
    }

    .important-info {
      background: #fff3cd;
      border: 1px solid #ffc107;
      border-radius: 10px;
      padding: 20px;
    }

    .important-info h3 {
      color: #856404;
      margin-top: 0;
    }

    .important-info ul {
      margin: 10px 0;
      padding-left: 20px;
      color: #856404;
    }

    .important-info li {
      margin-bottom: 8px;
    }

    .loading {
      text-align: center;
      padding: 40px;
      color: #666;
      font-size: 1.1em;
    }

    .button-group {
      display: flex;
      gap: 15px;
      justify-content: center;
      margin-top: 30px;
    }

    .btn-home,
    .btn-bookings {
      padding: 12px 30px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-size: 1em;
      font-weight: bold;
      transition: transform 0.3s ease;
    }

    .btn-home {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .btn-bookings {
      background: #e0e0e0;
      color: #333;
    }

    .btn-home:hover,
    .btn-bookings:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    @media (max-width: 600px) {
      .button-group {
        flex-direction: column;
      }

      .passenger-row {
        flex-wrap: wrap;
      }
    }
  `]
})
export class BookingConfirmationComponent implements OnInit {
  booking: Booking | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private trainService: TrainService
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const bookingId = params['bookingId'];
      if (bookingId) {
        this.loadBooking(bookingId);
      }
    });
  }

  loadBooking(bookingId: string) {
    const bookings = this.trainService.getAllBookings();
    this.booking = bookings.find(b => b.bookingId === bookingId) || null;
  }

  goHome() {
    this.router.navigate(['/']);
  }

  viewMyBookings() {
    this.router.navigate(['/my-bookings']);
  }
}
