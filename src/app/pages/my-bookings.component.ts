import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TrainService } from '../services/train.service';
import { Booking } from '../models/train.model';
import { TranslatePipe } from '../i18n/translate.pipe';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  template: `
    <div class="my-bookings-container">
      <h1>{{ 'myBookings.title' | translate }}</h1>

      <div *ngIf="bookings.length > 0; else noBookings" class="bookings-list">
        <div *ngFor="let booking of bookings" class="booking-card">
          <div class="booking-header">
            <div class="booking-info">
              <h3>{{ booking.trainName }}</h3>
              <span class="booking-id">{{ 'myBookings.bookingId' | translate }}: {{ booking.bookingId }}</span>
            </div>
            <div [class]="'status ' + booking.status.toLowerCase()">
              {{ 'myBookings.' + booking.status.toLowerCase() | translate }}
            </div>
          </div>

          <div class="journey-info">
            <div class="station">
              <div class="station-name">{{ booking.source }}</div>
              <div class="station-label">{{ 'confirmation.fromLocation' | translate }}</div>
            </div>
            <div class="arrow">→</div>
            <div class="station">
              <div class="station-name">{{ booking.destination }}</div>
              <div class="station-label">{{ 'confirmation.toLocation' | translate }}</div>
            </div>
          </div>

          <div class="booking-details-grid">
            <div class="detail">
              <span class="label">{{ 'myBookings.date' | translate }}</span>
              <span class="value">{{ booking.journeyDate }}</span>
            </div>
            <div class="detail">
              <span class="label">{{ 'myBookings.passengerCount' | translate }}</span>
              <span class="value">{{ booking.passengers.length }}</span>
            </div>
            <div class="detail">
              <span class="label">{{ 'myBookings.totalPrice' | translate }}</span>
              <span class="value amount">{{ 'common.rupee' | translate }} {{ booking.totalAmount }}</span>
            </div>
            <div class="detail">
              <span class="label">{{ 'myBookings.bookingDate' | translate }}</span>
              <span class="value">{{ booking.bookingDate }}</span>
            </div>
          </div>

          <div class="passengers-section">
            <strong>{{ 'myBookings.passengersList' | translate }}</strong>
            <div class="passenger-list">
              <span *ngFor="let p of booking.passengers; let last = last">
                {{ p.name }}<span *ngIf="!last">, </span>
              </span>
            </div>
          </div>

          <div class="action-buttons">
            <button (click)="viewDetails(booking)" class="btn-view">{{ 'myBookings.viewDetails' | translate }}</button>
            <button (click)="cancelBooking(booking)" class="btn-cancel">{{ 'myBookings.cancelBooking' | translate }}</button>
          </div>
        </div>
      </div>

      <ng-template #noBookings>
        <div class="no-bookings">
          <p>{{ 'myBookings.noBookings' | translate }}</p>
          <button (click)="goHome()" class="btn-book-now">{{ 'myBookings.bookATrain' | translate }}</button>
        </div>
      </ng-template>

      <button (click)="goHome()" class="btn-back">{{ 'myBookings.backHome' | translate }}</button>
    </div>
  `,
  styles: [`
    .my-bookings-container {
      padding: 20px;
      max-width: 1000px;
      margin: 0 auto;
    }

    h1 {
      color: #333;
      margin-bottom: 30px;
    }

    .bookings-list {
      display: flex;
      flex-direction: column;
      gap: 20px;
      margin-bottom: 20px;
    }

    .booking-card {
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 10px;
      padding: 20px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      transition: transform 0.3s ease;
    }

    .booking-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    }

    .booking-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
      padding-bottom: 15px;
      border-bottom: 2px solid #f0f0f0;
    }

    .booking-info h3 {
      margin: 0;
      color: #333;
    }

    .booking-id {
      display: block;
      color: #666;
      font-size: 0.9em;
      margin-top: 5px;
    }

    .status {
      padding: 8px 15px;
      border-radius: 5px;
      font-weight: bold;
      font-size: 0.9em;
    }

    .status.confirmed {
      background: #d4edda;
      color: #155724;
    }

    .status.pending {
      background: #fff3cd;
      color: #856404;
    }

    .status.cancelled {
      background: #f8d7da;
      color: #721c24;
    }

    .journey-info {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
      padding: 15px;
      background: #f9f9f9;
      border-radius: 5px;
    }

    .station {
      text-align: center;
      flex: 1;
    }

    .station-name {
      font-size: 1.2em;
      font-weight: bold;
      color: #333;
    }

    .station-label {
      font-size: 0.85em;
      color: #666;
      margin-top: 3px;
    }

    .arrow {
      color: #667eea;
      font-size: 1.5em;
      margin: 0 20px;
    }

    .booking-details-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 15px;
      margin-bottom: 15px;
      padding: 15px;
      background: #f9f9f9;
      border-radius: 5px;
    }

    .detail {
      display: flex;
      flex-direction: column;
    }

    .label {
      font-weight: bold;
      color: #666;
      font-size: 0.85em;
    }

    .value {
      color: #333;
      margin-top: 5px;
      font-size: 1em;
    }

    .amount {
      color: #27ae60;
      font-weight: bold;
    }

    .passengers-section {
      margin: 15px 0;
      padding: 10px;
      background: #e3f2fd;
      border-radius: 5px;
    }

    .passenger-list {
      color: #1976d2;
      margin-top: 8px;
      font-size: 0.95em;
    }

    .action-buttons {
      display: flex;
      gap: 10px;
      margin-top: 15px;
    }

    .btn-view,
    .btn-cancel {
      flex: 1;
      padding: 10px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: bold;
      transition: transform 0.3s ease;
    }

    .btn-view {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .btn-cancel {
      background: #f0f0f0;
      color: #e74c3c;
    }

    .btn-view:hover,
    .btn-cancel:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .no-bookings {
      background: #e3f2fd;
      border: 1px solid #1976d2;
      border-radius: 10px;
      padding: 40px;
      text-align: center;
      color: #1976d2;
    }

    .btn-book-now {
      padding: 12px 30px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: bold;
      margin-top: 15px;
    }

    .btn-back {
      padding: 10px 20px;
      background: #e0e0e0;
      color: #333;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: bold;
    }

    .btn-back:hover,
    .btn-book-now:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    @media (max-width: 600px) {
      .booking-header {
        flex-direction: column;
        align-items: flex-start;
      }

      .status {
        margin-top: 10px;
      }

      .action-buttons {
        flex-direction: column;
      }
    }
  `]
})
export class MyBookingsComponent implements OnInit {
  bookings: Booking[] = [];

  constructor(
    private trainService: TrainService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadBookings();
  }

  loadBookings() {
    this.trainService.getBookings().subscribe(bookings => {
      this.bookings = bookings;
    });
  }

  viewDetails(booking: Booking) {
    alert(`Booking Details:\n\nBooking ID: ${booking.bookingId}\nTrain: ${booking.trainName}\nPassengers: ${booking.passengers.length}\nTotal Amount: ₹${booking.totalAmount}`);
  }

  cancelBooking(booking: Booking) {
    if (confirm('Are you sure you want to cancel this booking?')) {
      alert('Booking cancellation request has been submitted. Refund will be processed within 5-7 days.');
    }
  }

  goHome() {
    this.router.navigate(['/']);
  }
}
