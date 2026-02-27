import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { TrainListComponent } from './pages/train-list.component';
import { PassengerDetailsComponent } from './pages/passenger-details.component';
import { BookingSummaryComponent } from './pages/booking-summary.component';
import { BookingConfirmationComponent } from './pages/booking-confirmation.component';
import { MyBookingsComponent } from './pages/my-bookings.component';
import { TicketAvailabilityComponent } from './components/ticket-availability.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'trains', component: TrainListComponent },
  { path: 'passenger-details', component: PassengerDetailsComponent },
  { path: 'booking-summary', component: BookingSummaryComponent },
  { path: 'booking-confirmation', component: BookingConfirmationComponent },
  { path: 'my-bookings', component: MyBookingsComponent },
  { path: 'ticket-availability', component: TicketAvailabilityComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
