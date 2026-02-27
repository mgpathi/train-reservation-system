import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Train, Booking, Passenger, TicketAvailability } from '../models/train.model';

@Injectable({
  providedIn: 'root'
})
export class TrainService {
  private trains: Train[] = [
    {
      id: '1',
      name: 'Rajdhani Express',
      number: '12001',
      source: 'Mumbai',
      destination: 'Delhi',
      departureTime: '15:00',
      arrivalTime: '09:00',
      duration: '18h',
      availableSeats: 45,
      totalSeats: 72,
      fare: 3500,
      trainType: 'Rajdhani',
      amenities: ['WiFi', 'Food', 'AC', 'Charging Points']
    },
    {
      id: '2',
      name: 'Shatabdi Express',
      number: '12002',
      source: 'Delhi',
      destination: 'Jaipur',
      departureTime: '06:00',
      arrivalTime: '10:30',
      duration: '4h 30m',
      availableSeats: 25,
      totalSeats: 80,
      fare: 1200,
      trainType: 'Express',
      amenities: ['Food', 'AC', 'Charging Points']
    },
    {
      id: '3',
      name: 'Mumbai Local Express',
      number: '12003',
      source: 'Mumbai',
      destination: 'Pune',
      departureTime: '08:30',
      arrivalTime: '12:45',
      duration: '4h 15m',
      availableSeats: 60,
      totalSeats: 150,
      fare: 800,
      trainType: 'Express',
      amenities: ['AC']
    },
    {
      id: '4',
      name: 'Howrah Mail',
      number: '12004',
      source: 'Delhi',
      destination: 'Kolkata',
      departureTime: '19:00',
      arrivalTime: '13:30',
      duration: '18h 30m',
      availableSeats: 35,
      totalSeats: 96,
      fare: 2800,
      trainType: 'Express',
      amenities: ['WiFi', 'Food', 'AC']
    },
    {
      id: '5',
      name: 'Chennai Express',
      number: '12005',
      source: 'Mumbai',
      destination: 'Chennai',
      departureTime: '15:30',
      arrivalTime: '10:00',
      duration: '24h 30m',
      availableSeats: 42,
      totalSeats: 180,
      fare: 3200,
      trainType: 'SuperFast',
      amenities: ['Food', 'AC', 'WiFi']
    },
    {
      id: '6',
      name: 'Bangalore Local',
      number: '12006',
      source: 'Chennai',
      destination: 'Bangalore',
      departureTime: '22:00',
      arrivalTime: '05:30',
      duration: '7h 30m',
      availableSeats: 55,
      totalSeats: 120,
      fare: 1500,
      trainType: 'Express',
      amenities: ['AC', 'Food']
    }
  ];

  private bookings: Booking[] = [];
  private bookingSubject = new BehaviorSubject<Booking[]>([]);

  constructor() {}

  getTrains(): Observable<Train[]> {
    return new Observable(observer => {
      observer.next(this.trains);
      observer.complete();
    });
  }

  getTrainById(id: string): Observable<Train | undefined> {
    return new Observable(observer => {
      observer.next(this.trains.find(t => t.id === id));
      observer.complete();
    });
  }

  searchTrains(source: string, destination: string, date: string): Observable<Train[]> {
    return new Observable(observer => {
      const filtered = this.trains.filter(t =>
        t.source.toLowerCase().includes(source.toLowerCase()) &&
        t.destination.toLowerCase().includes(destination.toLowerCase())
      );
      observer.next(filtered);
      observer.complete();
    });
  }

  bookTicket(train: Train, passengers: Passenger[], journeyDate: string): Observable<Booking> {
    return new Observable(observer => {
      const bookingId = 'BK' + Date.now();
      const totalAmount = train.fare * passengers.length;

      const booking: Booking = {
        id: Math.random().toString(),
        bookingId: bookingId,
        trainId: train.id,
        trainName: train.name,
        passengers: passengers,
        journeyDate: journeyDate,
        source: train.source,
        destination: train.destination,
        totalAmount: totalAmount,
        bookingDate: new Date().toISOString().split('T')[0],
        status: 'Confirmed'
      };

      this.bookings.push(booking);
      this.bookingSubject.next(this.bookings);

      // Update available seats
      train.availableSeats -= passengers.length;

      observer.next(booking);
      observer.complete();
    });
  }

  getBookings(): Observable<Booking[]> {
    return this.bookingSubject.asObservable();
  }

  getTicketAvailability(trainId: string): Observable<TicketAvailability[]> {
    const availability: TicketAvailability[] = [];

    // Generate availability for next 15 days
    for (let i = 0; i < 15; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];

      availability.push({
        trainId: trainId,
        date: dateStr,
        general: Math.floor(Math.random() * 50) + 10,
        sleeper: Math.floor(Math.random() * 40) + 5,
        ac3: Math.floor(Math.random() * 30) + 5,
        ac2: Math.floor(Math.random() * 25) + 3,
        firstAc: Math.floor(Math.random() * 15) + 2
      });
    }

    return new Observable(observer => {
      observer.next(availability);
      observer.complete();
    });
  }

  getAllBookings(): Booking[] {
    return this.bookings;
  }
}
