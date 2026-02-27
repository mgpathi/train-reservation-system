/**
 * Test Data and Sample Usage Guide
 * This file contains examples of how the app works with sample data
 */

// ============================================
// SAMPLE BOOKING JOURNEY
// ============================================

const sampleJourney = {
  source: 'Mumbai',
  destination: 'Delhi',
  date: '2024-02-28', // You can use any future date
  passengers: 2,
  selectedTrain: {
    id: '1',
    name: 'Rajdhani Express',
    number: '12001',
    fare: 3500,
    seatClass: 'AC 2-Tier'
  }
};

// ============================================
// SAMPLE PASSENGER DETAILS
// ============================================

const samplePassengers = [
  {
    name: 'Raj Kumar',
    age: 35,
    gender: 'Male',
    email: 'raj.kumar@email.com',
    phone: '9876543210',
    seatClass: 'AC 2-Tier'
  },
  {
    name: 'Priya Singh',
    age: 32,
    gender: 'Female',
    email: 'priya.singh@email.com',
    phone: '9876543211',
    seatClass: 'AC 2-Tier'
  }
];

// ============================================
// EXPECTED BOOKING RESULT
// ============================================

const expectedBookingResult = {
  bookingId: 'BK1234567890',
  trainId: '1',
  trainName: 'Rajdhani Express',
  passengers: 2,
  totalFare: 7000,
  gst: 350,
  totalAmount: 7350,
  journeyDate: '2024-02-28',
  source: 'Mumbai',
  destination: 'Delhi',
  status: 'Confirmed',
  bookingDate: '2024-02-27'
};

// ============================================
// COMPLETE TEST SCENARIOS
// ============================================

const testScenarios = {
  // Scenario 1: Single Passenger Booking
  scenario1: {
    title: 'Single Passenger - Budget Train',
    steps: [
      'Search: Mumbai → Pune, Date: Tomorrow, Passengers: 1',
      'Select: Mumbai Local Express (₹800)',
      'Enter: Name, Age, Gender, Email, Phone, Seat: General',
      'Review: Amount = ₹800 + GST = ₹840',
      'Confirm: Payment by Card'
    ],
    expectedFare: 840
  },

  // Scenario 2: Family Booking
  scenario2: {
    title: 'Family Booking - Premium Train',
    steps: [
      'Search: Delhi → Kolkata, Date: Next Week, Passengers: 4',
      'Select: Howrah Mail (₹2800 per person)',
      'Enter: 4 passengers with different seat classes',
      'Review: Amount = ₹11200 + GST = ₹11760',
      'Confirm: Payment by UPI'
    ],
    expectedFare: 11760
  },

  // Scenario 3: Business Travel
  scenario3: {
    title: 'Business Travel - Fast Train',
    steps: [
      'Search: Delhi → Jaipur, Date: Today, Passengers: 2',
      'Select: Shatabdi Express (₹1200 per person)',
      'Enter: 2 business travelers with AC 2-Tier',
      'Review: Amount = ₹2400 + GST = ₹2520',
      'Confirm: Payment by Net Banking'
    ],
    expectedFare: 2520
  }
};

// ============================================
// VALIDATION TEST CASES
// ============================================

const validationTests = {
  // Valid passenger details
  valid: {
    name: 'Valid: 3+ characters',
    age: 'Valid: 1-120 years',
    email: 'Valid: proper@email.com format',
    phone: 'Valid: exactly 10 digits',
    gender: 'Valid: Male/Female/Other'
  },

  // Invalid passenger details
  invalid: {
    name: 'Invalid: Empty or only 1-2 chars',
    age: 'Invalid: 0, negative, or > 120',
    email: 'Invalid: missing @ or domain',
    phone: 'Invalid: less or more than 10 digits',
    gender: 'Invalid: Not selected'
  }
};

// ============================================
// SEAT AVAILABILITY PATTERNS
// ============================================

const seatAvailabilityPattern = {
  description: 'Ticket availability for next 15 days',
  seatClasses: [
    'General (Budget)',
    'Sleeper (Economic)',
    'AC 3-Tier (Comfort)',
    'AC 2-Tier (Premium)',
    'First AC (Luxury)'
  ],
  availabilityRanges: {
    'Low (< 10)': 'Warning - Book Soon',
    'Medium (10-30)': 'Available',
    'High (> 30)': 'Plenty Available'
  }
};

// ============================================
// TRAIN TYPES & CHARACTERISTICS
// ============================================

const trainTypes = {
  'Rajdhani': {
    speed: 'Fastest',
    stops: 'Minimal',
    amenities: ['WiFi', 'Food', 'AC', 'Charging'],
    priceRange: '₹3000-₹5000',
    example: 'Rajdhani Express (Mumbai-Delhi)'
  },
  'Express': {
    speed: 'Fast',
    stops: 'Moderate',
    amenities: ['AC', 'Food', 'Charging'],
    priceRange: '₹800-₹3000',
    example: 'Howrah Mail, Shatabdi Express'
  },
  'SuperFast': {
    speed: 'Medium',
    stops: 'Regular',
    amenities: ['Food', 'AC', 'WiFi'],
    priceRange: '₹2000-₹3500',
    example: 'Chennai Express'
  },
  'Local': {
    speed: 'Moderate',
    stops: 'Many',
    amenities: ['AC'],
    priceRange: '₹500-₹2000',
    example: 'Mumbai Local Express, Bangalore Local'
  }
};

// ============================================
// FARE CALCULATION EXAMPLE
// ============================================

const fareCalculationExample = {
  baseFare: 3500,
  numberOfPassengers: 2,
  subtotal: 7000,
  gstPercentage: 5,
  gstAmount: 350,
  totalAmount: 7350,
  breakdown: {
    'Passenger 1 Fare': 3500,
    'Passenger 2 Fare': 3500,
    'Subtotal': 7000,
    'GST (5%)': 350,
    'Total Amount': 7350
  }
};

// ============================================
// PAYMENT METHODS
// ============================================

const paymentMethods = [
  {
    name: 'Credit/Debit Card',
    icon: '💳',
    processing: 'Instant',
    description: 'Visa, MasterCard, Rupay'
  },
  {
    name: 'UPI',
    icon: '📱',
    processing: 'Instant',
    description: 'Google Pay, PhonePe, Paytm'
  },
  {
    name: 'Net Banking',
    icon: '🏦',
    processing: 'Instant',
    description: 'All major banks supported'
  }
];

// ============================================
// BOOKING STATUS MEANINGS
// ============================================

const bookingStatuses = {
  'Confirmed': {
    color: 'Green',
    meaning: 'Booking confirmed, ticket confirmed',
    action: 'Download ticket / Cancel booking'
  },
  'Pending': {
    color: 'Yellow',
    meaning: 'Payment pending or under verification',
    action: 'Complete payment'
  },
  'Cancelled': {
    color: 'Red',
    meaning: 'Booking cancelled by user or system',
    action: 'View refund status'
  }
};

// ============================================
// APIs/METHODS REFERENCE
// ============================================

const apiReference = {
  TrainService: {
    getTrains: '() => Observable<Train[]>',
    getTrainById: '(id: string) => Observable<Train>',
    searchTrains: '(source, destination, date) => Observable<Train[]>',
    bookTicket: '(train, passengers, date) => Observable<Booking>',
    getBookings: '() => Observable<Booking[]>',
    getTicketAvailability: '(trainId) => Observable<TicketAvailability[]>'
  },
  Components: {
    HomeComponent: 'Search interface',
    TrainListComponent: 'Display search results',
    PassengerDetailsComponent: 'Enter passenger info',
    BookingSummaryComponent: 'Review and confirm',
    BookingConfirmationComponent: 'Show confirmation',
    MyBookingsComponent: 'View all bookings',
    TicketAvailabilityComponent: '15-day calendar'
  }
};

// ============================================
// QUICK NAVIGATION GUIDE
// ============================================

const navigationFlow = [
  '1. Home (/) - Start here to search',
  '2. Train List (/trains) - Choose your train',
  '3. Passenger Details (/passenger-details) - Fill passenger info',
  '4. Booking Summary (/booking-summary) - Review and confirm',
  '5. Confirmation (/booking-confirmation) - Get booking reference',
  '6. My Bookings (/my-bookings) - View all your tickets'
];

// ============================================
// TESTING TIPS
// ============================================

const testingTips = [
  'Use browser DevTools (F12) to check network/console',
  'Try different date combinations',
  'Test with 1-6 passengers',
  'Try all 6 sample trains',
  'Test form validation by entering invalid data',
  'Check responsive design at different screen sizes',
  'Refresh browser to clear all bookings',
  'Try canceling bookings to see status changes',
  'Experiment with different payment methods',
  'Check mobile view on smaller screens'
];

export {
  sampleJourney,
  samplePassengers,
  expectedBookingResult,
  testScenarios,
  validationTests,
  seatAvailabilityPattern,
  trainTypes,
  fareCalculationExample,
  paymentMethods,
  bookingStatuses,
  apiReference,
  navigationFlow,
  testingTips
};
