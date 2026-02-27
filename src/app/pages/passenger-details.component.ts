import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslatePipe } from '../i18n/translate.pipe';
import { Passenger } from '../models/train.model';

@Component({
  selector: 'app-passenger-details',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, TranslatePipe],
  template: `
    <div class="passenger-container">
      <h1>{{ 'passenger.title' | translate }}</h1>
      <p class="subtitle">{{ 'passenger.trainId' | translate }} {{ trainId }} | {{ 'passenger.passengerCount' | translate }} {{ numberOfPassengers }}</p>

      <form (ngSubmit)="onSubmit()" class="passenger-form">
        <div *ngFor="let i of getPassengerNumbers(); let idx = index" class="passenger-card">
          <div class="card-header">
            <h3>{{ 'passenger.passengerLabel' | translate }} {{ i }}</h3>
          </div>

          <div class="form-group">
            <label>{{ 'passenger.name' | translate }} <span class="required">*</span></label>
            <input
              type="text"
              [(ngModel)]="passengers[idx].name"
              name="name-{{ idx }}"
              [placeholder]="'passenger.name' | translate"
              required
            />
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>{{ 'passenger.age' | translate }} <span class="required">*</span></label>
              <input
                type="number"
                [(ngModel)]="passengers[idx].age"
                name="age-{{ idx }}"
                min="1"
                max="120"
                [placeholder]="'passenger.age' | translate"
                required
              />
            </div>

            <div class="form-group">
              <label>{{ 'passenger.gender' | translate }} <span class="required">*</span></label>
              <select [(ngModel)]="passengers[idx].gender" name="gender-{{ idx }}" required>
                <option value="">{{ 'passenger.selectGender' | translate }}</option>
                <option value="Male">{{ 'passenger.male' | translate }}</option>
                <option value="Female">{{ 'passenger.female' | translate }}</option>
                <option value="Other">{{ 'passenger.other' | translate }}</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label>{{ 'passenger.email' | translate }} <span class="required">*</span></label>
            <input
              type="email"
              [(ngModel)]="passengers[idx].email"
              name="email-{{ idx }}"
              [placeholder]="'passenger.emailPlaceholder' | translate"
              required
            />
          </div>

          <div class="form-group">
            <label>{{ 'passenger.phone' | translate }} <span class="required">*</span></label>
            <input
              type="tel"
              [(ngModel)]="passengers[idx].phone"
              name="phone-{{ idx }}"
              [placeholder]="'passenger.phonePlaceholder' | translate"
              pattern="[0-9]{10}"
              required
            />
          </div>

          <div class="form-group">
            <label>{{ 'passenger.seatClass' | translate }} <span class="required">*</span></label>
            <select [(ngModel)]="passengers[idx].seatClass" name="class-{{ idx }}" required>
              <option value="">{{ 'passenger.selectSeatClass' | translate }}</option>
              <option value="General">{{ 'passenger.generalClass' | translate }}</option>
              <option value="Sleeper">{{ 'passenger.sleeperClass' | translate }}</option>
              <option value="AC_3_Tier">{{ 'passenger.ac3TierClass' | translate }}</option>
              <option value="AC_2_Tier">{{ 'passenger.ac2TierClass' | translate }}</option>
              <option value="First_AC">{{ 'passenger.firstAcClass' | translate }}</option>
            </select>
          </div>
        </div>

        <div class="button-group">
          <button type="button" (click)="goBack()" class="btn-cancel">{{ 'passenger.back' | translate }}</button>
          <button type="submit" class="btn-proceed">{{ 'passenger.proceedPayment' | translate }}</button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .passenger-container {
      padding: 20px;
      max-width: 900px;
      margin: 0 auto;
    }

    h1 {
      color: #333;
      margin-bottom: 10px;
    }

    .subtitle {
      color: #666;
      margin-bottom: 30px;
      font-size: 0.95em;
    }

    .passenger-form {
      display: flex;
      flex-direction: column;
      gap: 30px;
    }

    .passenger-card {
      background: white;
      border: 1px solid #ddd;
      border-radius: 10px;
      padding: 25px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .card-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 15px;
      margin: -25px -25px 20px -25px;
      border-radius: 10px 10px 0 0;
    }

    .card-header h3 {
      margin: 0;
    }

    .form-group {
      margin-bottom: 15px;
      display: flex;
      flex-direction: column;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
    }

    label {
      font-weight: bold;
      margin-bottom: 8px;
      color: #333;
    }

    input,
    select {
      padding: 12px;
      border: 1px solid #ddd;
      border-radius: 5px;
      font-size: 1em;
      transition: border-color 0.3s ease;
    }

    input:focus,
    select:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 5px rgba(102, 126, 234, 0.3);
    }

    .button-group {
      display: flex;
      gap: 15px;
      margin-top: 30px;
      justify-content: center;
    }

    .btn-cancel,
    .btn-proceed {
      padding: 12px 30px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-size: 1em;
      font-weight: bold;
      transition: transform 0.3s ease;
    }

    .btn-cancel {
      background: #e0e0e0;
      color: #333;
    }

    .btn-cancel:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    .btn-proceed {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      flex: 1;
      max-width: 200px;
    }

    .btn-proceed:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }

    @media (max-width: 600px) {
      .form-row {
        grid-template-columns: 1fr;
      }

      .button-group {
        flex-direction: column;
      }

      .btn-proceed {
        max-width: 100%;
      }
    }
  `]
})
export class PassengerDetailsComponent implements OnInit {
  numberOfPassengers: number = 1;
  trainId: string = '';
  passengers: Passenger[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.trainId = params['trainId'] || '';
      this.numberOfPassengers = parseInt(params['passengers']) || 1;
      this.initializePassengers();
    });
  }

  initializePassengers() {
    this.passengers = [];
    for (let i = 0; i < this.numberOfPassengers; i++) {
      this.passengers.push({
        name: '',
        age: 25,
        gender: 'Male',
        email: '',
        phone: '',
        seatClass: 'General'
      });
    }
  }

  getPassengerNumbers(): number[] {
    return Array.from({ length: this.numberOfPassengers }, (_, i) => i + 1);
  }

  onSubmit() {
    if (this.validateForm()) {
      this.router.navigate(['/booking-summary'], {
        queryParams: {
          trainId: this.trainId
        },
        state: { passengers: this.passengers }
      });
    }
  }

  validateForm(): boolean {
    const isValid = this.passengers.every(p =>
      p.name.trim() !== '' &&
      p.age > 0 &&
      (p.gender === 'Male' || p.gender === 'Female' || p.gender === 'Other') &&
      p.email.trim() !== '' &&
      p.phone.match(/^\d{10}$/) &&
      (p.seatClass === 'General' || p.seatClass === 'Sleeper' || p.seatClass === 'AC_3_Tier' || p.seatClass === 'AC_2_Tier' || p.seatClass === 'First_AC')
    );

    if (!isValid) {
      alert('Please fill all required fields correctly');
    }

    return isValid;
  }

  goBack() {
    this.router.navigate(['/trains']);
  }
}
