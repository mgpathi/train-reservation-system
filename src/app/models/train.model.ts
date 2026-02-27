export interface Train {
  id: string;
  name: string;
  number: string;
  source: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  availableSeats: number;
  totalSeats: number;
  fare: number;
  trainType: 'Express' | 'SuperFast' | 'Local' | 'Rajdhani';
  amenities: string[];
}

export interface Passenger {
  id?: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  email: string;
  phone: string;
  seatNumber?: string;
  seatClass: 'General' | 'Sleeper' | 'AC_3_Tier' | 'AC_2_Tier' | 'First_AC';
}

export interface Booking {
  id: string;
  bookingId: string;
  trainId: string;
  trainName: string;
  passengers: Passenger[];
  journeyDate: string;
  source: string;
  destination: string;
  totalAmount: number;
  bookingDate: string;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
}

export interface TicketAvailability {
  trainId: string;
  date: string;
  general: number;
  sleeper: number;
  ac3: number;
  ac2: number;
  firstAc: number;
}
