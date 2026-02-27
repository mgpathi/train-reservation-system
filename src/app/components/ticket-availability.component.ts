import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TrainService } from '../services/train.service';
import { TicketAvailability, Train } from '../models/train.model';
import { TranslatePipe } from '../i18n/translate.pipe';

@Component({
  selector: 'app-ticket-availability',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  template: `
    <div class="availability-container">
      <h1>{{ 'ticketAvailability.title' | translate }}</h1>
      <p *ngIf="train" class="train-info">{{ train.name }} - {{ train.source }} {{ 'common.to' | translate }} {{ train.destination }}</p>

      <div *ngIf="availability.length > 0; else loading" class="availability-table">
        <table>
          <thead>
            <tr>
              <th>{{ 'ticketAvailability.date' | translate }}</th>
              <th>{{ 'ticketAvailability.general' | translate }}</th>
              <th>{{ 'ticketAvailability.sleeper' | translate }}</th>
              <th>{{ 'ticketAvailability.ac3Tier' | translate }}</th>
              <th>{{ 'ticketAvailability.ac2Tier' | translate }}</th>
              <th>{{ 'ticketAvailability.firstAc' | translate }}</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let slot of availability" [class.low-availability]="isLowAvailability(slot)">
              <td class="date">{{ formatDate(slot.date) }}</td>
              <td [class.available]="slot.general > 0" [class.unavailable]="slot.general === 0">
                {{ slot.general }}
              </td>
              <td [class.available]="slot.sleeper > 0" [class.unavailable]="slot.sleeper === 0">
                {{ slot.sleeper }}
              </td>
              <td [class.available]="slot.ac3 > 0" [class.unavailable]="slot.ac3 === 0">
                {{ slot.ac3 }}
              </td>
              <td [class.available]="slot.ac2 > 0" [class.unavailable]="slot.ac2 === 0">
                {{ slot.ac2 }}
              </td>
              <td [class.available]="slot.firstAc > 0" [class.unavailable]="slot.firstAc === 0">
                {{ slot.firstAc }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <ng-template #loading>
        <div class="loading">{{ 'ticketAvailability.loading' | translate }}</div>
      </ng-template>

      <button (click)="goBack()" class="btn-back">{{ 'ticketAvailability.back' | translate }}</button>
    </div>
  `,
  styles: [`
    .availability-container {
      padding: 20px;
      max-width: 1000px;
      margin: 0 auto;
    }

    h1 {
      color: #333;
      margin-bottom: 10px;
    }

    .train-info {
      color: #666;
      margin-bottom: 20px;
      font-size: 1.1em;
    }

    .availability-table {
      background: white;
      border-radius: 10px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      overflow-x: auto;
      margin-bottom: 20px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    thead {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    th {
      padding: 15px;
      text-align: center;
      font-weight: bold;
    }

    td {
      padding: 12px 15px;
      text-align: center;
      border-bottom: 1px solid #e0e0e0;
    }

    .date {
      text-align: left;
      font-weight: 500;
      color: #333;
    }

    tbody tr:hover {
      background: #f5f5f5;
    }

    .low-availability {
      background: #fff3cd;
    }

    .available {
      color: #27ae60;
      font-weight: bold;
    }

    .unavailable {
      color: #e74c3c;
      font-weight: bold;
    }

    .loading {
      text-align: center;
      padding: 40px;
      color: #666;
    }

    .btn-back {
      padding: 10px 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: bold;
      margin-top: 20px;
    }

    .btn-back:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }
  `]
})
export class TicketAvailabilityComponent implements OnInit {
  availability: TicketAvailability[] = [];
  train: Train | null = null;
  trainId: string = '';

  constructor(
    private trainService: TrainService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.trainId = params['trainId'] || '';
      if (this.trainId) {
        this.loadTrainInfo();
        this.loadAvailability();
      }
    });
  }

  loadTrainInfo() {
    this.trainService.getTrainById(this.trainId).subscribe(train => {
      this.train = train || null;
    });
  }

  loadAvailability() {
    this.trainService.getTicketAvailability(this.trainId).subscribe(availability => {
      this.availability = availability;
    });
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  isLowAvailability(slot: TicketAvailability): boolean {
    const total = slot.general + slot.sleeper + slot.ac3 + slot.ac2 + slot.firstAc;
    return total < 20;
  }

  goBack() {
    this.router.navigate(['/trains']);
  }
}
