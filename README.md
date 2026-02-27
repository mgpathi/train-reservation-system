# Train Ticket Reservation System

A comprehensive Angular-based train ticket reservation system inspired by IRCTC (Indian Railways Catering and Tourism Corporation). This application allows users to search for trains, check ticket availability, book tickets, and manage their bookings.

## Features

### 1. **Home Page / Search**
   - Search trains by source and destination
   - Filter by date of journey
   - Select number of passengers
   - Real-time search with sample train data

### 2. **Train List & Availability**
   - Display available trains matching search criteria
   - Show train details: Name, Number, Departure/Arrival Time, Duration
   - Display seat availability and pricing
   - View amenities for each train
   - Direct booking option from train list

### 3. **Ticket Availability Calendar**
   - View ticket availability for next 15 days
   - Check availability by seat class:
     - General
     - Sleeper
     - AC 3-Tier
     - AC 2-Tier
     - First AC
   - Visual indicators for low availability

### 4. **Passenger Details Form**
   - Enter details for all passengers:
     - Name (required)
     - Age (required)
     - Gender (required)
     - Email (required)
     - Phone Number (required - 10 digits)
     - Seat Class preference (required)
   - Form validation for all fields
   - Dynamic form generation based on number of passengers

### 5. **Booking Summary**
   - Review all journey and passenger details
   - Calculate total fare with GST
   - Select payment method (Card, UPI, Net Banking)
   - Accept terms and conditions
   - Confirm booking

### 6. **Booking Confirmation**
   - Display confirmation with booking reference ID
   - Show journey and passenger details
   - Display total amount paid
   - Guidelines for travelers
   - Links to view bookings or return to home

### 7. **My Bookings**
   - View all user bookings
   - Display booking status (Confirmed, Pending, Cancelled)
   - See journey details for each booking
   - View passenger list
   - Options to view details or cancel bookings

## Technology Stack

- **Framework**: Angular 17+
- **Language**: TypeScript
- **Styling**: CSS3 (with responsive design)
- **State Management**: RxJS/BehaviorSubject
- **Routing**: Angular Router
- **Build Tool**: Angular CLI

## Sample Data

The application includes sample data for 6 trains:

1. **Rajdhani Express** (Mumbai → Delhi)
   - Train #12001
   - Departure: 15:00, Arrival: 09:00 (Next day)
   - Duration: 18h
   - Fare: ₹3500

2. **Shatabdi Express** (Delhi → Jaipur)
   - Train #12002
   - Departure: 06:00, Arrival: 10:30
   - Duration: 4h 30m
   - Fare: ₹1200

3. **Mumbai Local Express** (Mumbai → Pune)
   - Train #12003
   - Departure: 08:30, Arrival: 12:45
   - Duration: 4h 15m
   - Fare: ₹800

4. **Howrah Mail** (Delhi → Kolkata)
   - Train #12004
   - Departure: 19:00, Arrival: 13:30 (Next day)
   - Duration: 18h 30m
   - Fare: ₹2800

5. **Chennai Express** (Mumbai → Chennai)
   - Train #12005
   - Departure: 15:30, Arrival: 10:00 (Next day)
   - Duration: 24h 30m
   - Fare: ₹3200

6. **Bangalore Local** (Chennai → Bangalore)
   - Train #12006
   - Departure: 22:00, Arrival: 05:30 (Next day)
   - Duration: 7h 30m
   - Fare: ₹1500

## Project Structure

```
train-reservation-system/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── ticket-availability.component.ts
│   │   ├── pages/
│   │   │   ├── home.component.ts
│   │   │   ├── train-list.component.ts
│   │   │   ├── passenger-details.component.ts
│   │   │   ├── booking-summary.component.ts
│   │   │   ├── booking-confirmation.component.ts
│   │   │   └── my-bookings.component.ts
│   │   ├── models/
│   │   │   └── train.model.ts
│   │   ├── services/
│   │   │   └── train.service.ts
│   │   ├── app.component.ts
│   │   └── app.routes.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── package.json
├── tsconfig.json
├── tsconfig.app.json
└── angular.json
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)

### Installation Steps

1. **Navigate to project directory**
   ```bash
   cd train-reservation-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   ```
   http://localhost:4200
   ```

### Building for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/train-reservation-system` directory.

## Usage Guide

### Step 1: Search Trains
- Enter source and destination cities
- Select your journey date
- Specify number of passengers
- Click "Search Trains"

### Step 2: Select Train
- Browse available trains
- View details and amenities
- Check seat availability
- Click "Book Now" to proceed

### Step 3: Enter Passenger Details
- Fill in details for each passenger
- Select preferred seat class
- Validate all information
- Click "Proceed to Payment"

### Step 4: Review & Confirm
- Review booking summary
- Select payment method
- Accept terms and conditions
- Confirm booking

### Step 5: Get Confirmation
- Receive booking reference ID
- View all booking details
- Accept guidelines for travel
- Save or print confirmation

### Manage Bookings
- Navigate to "My Bookings"
- View all your reservations
- Check booking status
- Cancel bookings if needed

## Models & Interfaces

### Train
```typescript
interface Train {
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
```

### Passenger
```typescript
interface Passenger {
  id?: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  email: string;
  phone: string;
  seatNumber?: string;
  seatClass: 'General' | 'Sleeper' | 'AC_3_Tier' | 'AC_2_Tier' | 'First_AC';
}
```

### Booking
```typescript
interface Booking {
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
```

## Services

### TrainService
- `getTrains()`: Fetch all trains
- `getTrainById(id)`: Get specific train details
- `searchTrains(source, destination, date)`: Search trains
- `bookTicket(train, passengers, date)`: Create a booking
- `getBookings()`: Fetch all bookings
- `getTicketAvailability(trainId)`: Get availability for next 15 days
- `getAllBookings()`: Get all bookings (non-observable)

## Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop browsers (1024px and above)
- Tablets (768px - 1024px)
- Mobile phones (below 768px)

## Color Scheme

- **Primary Gradient**: #667eea to #764ba2 (Purple-Blue)
- **Success**: #27ae60 (Green)
- **Background**: #f5f5f5 (Light Gray)
- **Text**: #333 (Dark Gray)
- **Borders**: #e0e0e0 (Border Gray)

## Future Enhancements

- Backend API integration
- User authentication/login
- Payment gateway integration
- Email notifications
- SMS delivery for confirmations
- Seat selection UI with visual map
- Cancellation with refund calculation
- Multiple language support
- Dark theme
- Advanced filters (train type, amenities)
- Ratings and reviews

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized for fast loading
- Lazy loading of components
- Efficient state management
- Responsive images
- Minimal external dependencies

## License

MIT License - Feel free to use and modify

## Support

For issues or questions, please contact the development team or refer to the documentation.

---

**Created**: February 2024
**Version**: 1.0.0
**Status**: Production Ready
