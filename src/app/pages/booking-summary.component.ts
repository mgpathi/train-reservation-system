import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TrainService } from '../services/train.service';
import { TranslatePipe } from '../i18n/translate.pipe';
import { Passenger, Train, Booking } from '../models/train.model';

@Component({
  selector: 'app-booking-summary',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  template: `
    <div class="booking-container">
      <h1>{{ 'booking.title' | translate }}</h1>

      <div *ngIf="train && passengers.length > 0; else loading" class="summary-content">
        <div class="train-summary">
          <div class="section-header">
            <h2>{{ 'booking.trainDetails' | translate }}</h2>
          </div>
          <div class="summary-grid">
            <div class="summary-item">
              <span class="label">{{ 'booking.trainName' | translate }}</span>
              <span class="value">{{ train.name }}</span>
            </div>
            <div class="summary-item">
              <span class="label">{{ 'booking.trainNumber' | translate }}</span>
              <span class="value">#{{ train.number }}</span>
            </div>
            <div class="summary-item">
              <span class="label">{{ 'booking.from' | translate }}</span>
              <span class="value">{{ train.source }}</span>
            </div>
            <div class="summary-item">
              <span class="label">{{ 'booking.to' | translate }}</span>
              <span class="value">{{ train.destination }}</span>
            </div>
            <div class="summary-item">
              <span class="label">{{ 'booking.departure' | translate }}</span>
              <span class="value">{{ train.departureTime }}</span>
            </div>
            <div class="summary-item">
              <span class="label">{{ 'booking.arrival' | translate }}</span>
              <span class="value">{{ train.arrivalTime }}</span>
            </div>
          </div>
        </div>

        <div class="passengers-summary">
          <div class="section-header">
            <h2>{{ 'booking.passengerDetails' | translate }}</h2>
          </div>
          <div class="passengers-list">
            <div *ngFor="let passenger of passengers; let idx = index" class="passenger-item">
              <div class="passenger-info">
                <span class="passenger-name">{{ idx + 1 }}. {{ passenger.name }}</span>
                <span class="passenger-details">
                  {{ passenger.age }} {{ 'common.years' | translate }}, {{ passenger.gender }} | {{ passenger.seatClass }}
                </span>
                <span class="passenger-contact">
                  {{ passenger.email }} | {{ passenger.phone }}
                </span>
              </div>
              <div class="passenger-fare">
                {{ 'common.rupee' | translate }} {{ train.fare }}
              </div>
            </div>
          </div>
        </div>

        <div class="fare-summary">
          <div class="section-header">
            <h2>{{ 'booking.fareDetails' | translate }}</h2>
          </div>
          <div class="fare-items">
            <div class="fare-item">
              <span>{{ 'booking.farePerPassenger' | translate }}</span>
              <span>{{ 'common.rupee' | translate }} {{ train.fare }}</span>
            </div>
            <div class="fare-item">
              <span>{{ 'booking.numberOfPassengers' | translate }}</span>
              <span>{{ passengers.length }}</span>
            </div>
            <div class="fare-item">
              <span>{{ 'booking.gst' | translate }}</span>
              <span>{{ 'common.rupee' | translate }} {{ getTotalFare() * 0.05 | number: '1.2-2' }}</span>
            </div>
            <div class="fare-item total">
              <span>{{ 'booking.totalAmount' | translate }}</span>
              <span>{{ 'common.rupee' | translate }} {{ getTotalFare() * 1.05 | number: '1.2-2' }}</span>
            </div>
          </div>
        </div>

        <div class="payment-section">
          <div class="section-header">
            <h2>{{ 'booking.paymentMethod' | translate }}</h2>
          </div>
          <div class="payment-options">
            <label class="radio-option">
              <input type="radio" name="payment" value="card" [(ngModel)]="paymentMethod" />
              <span>{{ 'booking.creditDebitCard' | translate }}</span>
            </label>
            <label class="radio-option">
              <input type="radio" name="payment" value="upi" [(ngModel)]="paymentMethod" />
              <span>{{ 'booking.upi' | translate }}</span>
            </label>
            <label class="radio-option">
              <input type="radio" name="payment" value="netbanking" [(ngModel)]="paymentMethod" />
              <span>{{ 'booking.netBanking' | translate }}</span>
            </label>
          </div>
        </div>

        <div class="terms">
          <label>
            <input type="checkbox" [(ngModel)]="agreeToTerms" name="terms" />
            <span>{{ 'booking.agreeToTerms' | translate }}</span>
          </label>
        </div>

        <div class="button-group">
          <button (click)="goBack()" class="btn-back">{{ 'booking.back' | translate }}</button>
          <button
            (click)="confirmBooking()"
            [disabled]="!agreeToTerms"
            class="btn-confirm"
          >
            {{ 'booking.confirmBook' | translate }} ({{ 'common.rupee' | translate }} {{ getTotalFare() * 1.05 | number: '1.2-2' }})
          </button>
        </div>
      </div>

      <ng-template #loading>
        <div class="loading">{{ 'booking.loading' | translate }}</div>
      </ng-template>
    </div>
  `,
  styles: [`
    .booking-container {
      padding: 20px;
      max-width: 900px;
      margin: 0 auto;
    }

    h1 {
      color: #333;
      margin-bottom: 30px;
      text-align: center;
    }

    .summary-content {
      display: flex;
      flex-direction: column;
      gap: 30px;
    }

    .section-header {
      display: flex;
      align-items: center;
      margin-bottom: 20px;
      border-bottom: 2px solid #667eea;
      padding-bottom: 10px;
    }

    .section-header h2 {
      margin: 0;
      color: #333;
    }

    .train-summary,
    .passengers-summary,
    .fare-summary,
    .payment-section {
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 10px;
      padding: 20px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
    }

    .summary-item {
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
    }

    .value {
      color: #333;
      font-size: 1.1em;
      margin-top: 5px;
    }

    .passengers-list {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .passenger-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px;
      background: #f9f9f9;
      border-radius: 5px;
      border-left: 4px solid #667eea;
    }

    .passenger-info {
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .passenger-name {
      font-weight: bold;
      color: #333;
      margin-bottom: 5px;
    }

    .passenger-details,
    .passenger-contact {
      font-size: 0.9em;
      color: #666;
    }

    .passenger-contact {
      margin-top: 3px;
    }

    .passenger-fare {
      font-weight: bold;
      color: #27ae60;
      font-size: 1.1em;
      min-width: 80px;
      text-align: right;
    }

    .fare-items {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .fare-item {
      display: flex;
      justify-content: space-between;
      padding: 10px;
      background: #f9f9f9;
      border-radius: 5px;
    }

    .fare-item.total {
      background: #667eea;
      color: white;
      font-weight: bold;
      font-size: 1.2em;
    }

    .payment-options {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 15px;
    }

    .radio-option {
      display: flex;
      align-items: center;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 5px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .radio-option:hover {
      border-color: #667eea;
      background: #f0f0f0;
    }

    .radio-option input {
      margin-right: 10px;
      cursor: pointer;
    }

    .terms {
      background: #f9f9f9;
      padding: 15px;
      border-radius: 5px;
    }

    .terms label {
      display: flex;
      align-items: center;
      cursor: pointer;
    }

    .terms input {
      margin-right: 10px;
    }

    .button-group {
      display: flex;
      gap: 15px;
      justify-content: center;
      margin-top: 30px;
    }

    .btn-back,
    .btn-confirm {
      padding: 12px 30px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-size: 1em;
      font-weight: bold;
      transition: transform 0.3s ease;
    }

    .btn-back {
      background: #e0e0e0;
      color: #333;
    }

    .btn-back:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    .btn-confirm {
      background: linear-gradient(135deg, #27ae60 0%, #229954 100%);
      color: white;
      flex: 1;
      max-width: 250px;
    }

    .btn-confirm:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(39, 174, 96, 0.4);
    }

    .btn-confirm:disabled {
      background: #ccc;
      cursor: not-allowed;
      opacity: 0.6;
    }

    .loading {
      text-align: center;
      padding: 40px;
      color: #666;
    }

    @media (max-width: 600px) {
      .passenger-item {
        flex-direction: column;
        align-items: flex-start;
      }

      .passenger-fare {
        margin-top: 10px;
        text-align: left;
      }

      .button-group {
        flex-direction: column;
      }

      .btn-confirm {
        max-width: 100%;
      }
    }
  `]
})
export class BookingSummaryComponent implements OnInit {
  passengers: Passenger[] = [];
  train: Train | null = null;
  paymentMethod: string = 'card';
  agreeToTerms: boolean = false;
  trainId: string = '';

  constructor(
    private router: Router,
    private location: Location,
    private trainService: TrainService
  ) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.passengers = navigation.extras.state['passengers'] || [];
    }
  }

  ngOnInit() {
    const navExtras = history.state;
    if (navExtras && navExtras.passengers) {
      this.passengers = navExtras.passengers;
    }

    // Get trainId from route params
    const urlParams = new URLSearchParams(window.location.search);
    this.trainId = urlParams.get('trainId') || '';

    if (this.trainId) {
      this.trainService.getTrainById(this.trainId).subscribe(train => {
        this.train = train || null;
      });
    }
  }

  getTotalFare(): number {
    if (!this.train) return 0;
    return this.train.fare * this.passengers.length;
  }

  confirmBooking() {
    if (!this.train) {
      alert('Train information not found');
      return;
    }

    this.trainService.bookTicket(this.train, this.passengers, '2024-02-28')
      .subscribe(booking => {
        this.router.navigate(['/booking-confirmation'], {
          queryParams: { bookingId: booking.bookingId }
        });
      });
  }

  goBack() {
    this.location.back();
  }
}
