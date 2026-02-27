import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TrainService } from '../services/train.service';
import { TranslatePipe } from '../i18n/translate.pipe';
import { Train } from '../models/train.model';

@Component({
  selector: 'app-train-list',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  template: `
    <div class="train-list-container">
      <div class="search-info">
        <h2>{{ 'trains.availableTrains' | translate }}</h2>
        <p>{{ from }} {{ 'common.to' | translate }} {{ to }} {{ 'trains.on' | translate }} {{ date }}</p>
        <button (click)="goBack()" class="btn-back">{{ 'trains.backToSearch' | translate }}</button>
      </div>

      <div *ngIf="trains.length > 0; else noTrains" class="trains-grid">
        <div *ngFor="let train of trains" class="train-card">
          <div class="train-header">
            <h3>{{ train.name }}</h3>
            <span class="train-number">{{ 'trains.trainNumber' | translate }} {{ train.number }}</span>
          </div>

          <div class="train-info">
            <div class="journey">
              <div class="time">{{ train.departureTime }}</div>
              <div class="location">{{ train.source }}</div>
            </div>
            <div class="duration">{{ train.duration }}</div>
            <div class="journey">
              <div class="time">{{ train.arrivalTime }}</div>
              <div class="location">{{ train.destination }}</div>
            </div>
          </div>

          <div class="train-details">
            <div class="detail">
              <span class="label">{{ 'trains.type' | translate }}</span>
              <span class="value">{{ train.trainType }}</span>
            </div>
            <div class="detail">
              <span class="label">{{ 'trains.available' | translate }}</span>
              <span class="value">{{ train.availableSeats }}/{{ train.totalSeats }}</span>
            </div>
            <div class="detail">
              <span class="label">{{ 'trains.fare' | translate }}</span>
              <span class="value fare">{{ 'common.rupee' | translate }} {{ train.fare }}</span>
            </div>
          </div>

          <div class="amenities">
            <strong>{{ 'trains.amenities' | translate }}:</strong>
            <div class="amenity-tags">
              <span *ngFor="let amenity of train.amenities" class="tag">{{ amenity }}</span>
            </div>
          </div>

          <button
            *ngIf="train.availableSeats > 0"
            (click)="selectTrain(train)"
            class="btn-book"
          >
            {{ 'trains.bookNow' | translate }}
          </button>
          <button *ngIf="train.availableSeats === 0" class="btn-disabled" disabled>
            {{ 'trains.noSeatsAvailable' | translate }}
          </button>
        </div>
      </div>

      <ng-template #noTrains>
        <div class="no-trains">
          <p>{{ 'trains.noTrains' | translate }}</p>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .train-list-container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .search-info {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 20px;
      border-radius: 10px;
      margin-bottom: 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .search-info h2 {
      margin: 0;
    }

    .search-info p {
      margin: 5px 0 0 0;
    }

    .btn-back {
      padding: 8px 16px;
      background: white;
      color: #667eea;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: bold;
    }

    .trains-grid {
      display: grid;
      gap: 20px;
    }

    .train-card {
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 10px;
      padding: 20px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .train-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    }

    .train-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
      border-bottom: 2px solid #f0f0f0;
      padding-bottom: 10px;
    }

    .train-header h3 {
      margin: 0;
      color: #333;
    }

    .train-number {
      background: #f0f0f0;
      padding: 5px 10px;
      border-radius: 5px;
      font-size: 0.9em;
      color: #666;
    }

    .train-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
      padding: 10px 0;
    }

    .journey {
      text-align: center;
      flex: 1;
    }

    .time {
      font-size: 1.3em;
      font-weight: bold;
      color: #333;
    }

    .location {
      color: #666;
      font-size: 0.9em;
    }

    .duration {
      color: #999;
      font-size: 0.9em;
      flex: 1;
      text-align: center;
    }

    .train-details {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 15px;
      margin-bottom: 15px;
      padding: 10px;
      background: #f9f9f9;
      border-radius: 5px;
    }

    .detail {
      display: flex;
      justify-content: space-between;
    }

    .label {
      font-weight: bold;
      color: #666;
    }

    .value {
      color: #333;
    }

    .fare {
      color: #27ae60;
      font-weight: bold;
      font-size: 1.1em;
    }

    .amenities {
      margin-bottom: 15px;
    }

    .amenity-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }

    .tag {
      background: #e3f2fd;
      color: #1976d2;
      padding: 5px 10px;
      border-radius: 15px;
      font-size: 0.85em;
    }

    .btn-book {
      width: 100%;
      padding: 12px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-size: 1em;
      font-weight: bold;
      transition: transform 0.3s ease;
    }

    .btn-book:hover {
      transform: scale(1.02);
    }

    .btn-disabled {
      width: 100%;
      padding: 12px;
      background: #ccc;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: not-allowed;
      font-size: 1em;
      font-weight: bold;
    }

    .no-trains {
      background: #fff3cd;
      border: 1px solid #ffc107;
      padding: 20px;
      border-radius: 10px;
      text-align: center;
      color: #856404;
    }
  `]
})
export class TrainListComponent implements OnInit {
  trains: Train[] = [];
  from: string = '';
  to: string = '';
  date: string = '';
  passengers: number = 1;

  constructor(
    private trainService: TrainService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.from = params['from'] || '';
      this.to = params['to'] || '';
      this.date = params['date'] || '';
      this.passengers = params['passengers'] || 1;
      this.searchTrains();
    });
  }

  searchTrains() {
    this.trainService.searchTrains(this.from, this.to, this.date)
      .subscribe(trains => {
        this.trains = trains;
      });
  }

  selectTrain(train: Train) {
    this.router.navigate(['/passenger-details'], {
      queryParams: {
        trainId: train.id,
        passengers: this.passengers,
        date: this.date
      }
    });
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
