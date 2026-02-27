# Quick Start Guide - Train Reservation System

## Getting Started in 5 Minutes

### Prerequisites
- Node.js installed (v16+)
- npm installed (v8+)
- A modern web browser

### Step 1: Install Dependencies
```bash
cd train-reservation-system
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

### Step 3: Open in Browser
Navigate to `http://localhost:4200`

## What to Expect

### Sample Journey: Mumbai to Delhi

1. **Home Page**
   - From: Mumbai
   - To: Delhi
   - Date: Select any date
   - Passengers: 2

2. **Train Selection**
   - You'll see "Rajdhani Express" listed
   - Click "Book Now"

3. **Enter Passenger Details**
   - Passenger 1:
     - Name: John Doe
     - Age: 30
     - Gender: Male
     - Email: john@example.com
     - Phone: 9876543210
     - Seat: AC 2-Tier
   
   - Passenger 2:
     - Name: Jane Smith
     - Age: 28
     - Gender: Female
     - Email: jane@example.com
     - Phone: 9876543211
     - Seat: AC 2-Tier

4. **Booking Summary**
   - Review all details
   - Total fare will be calculated
   - Select payment method
   - Accept terms
   - Click "Confirm & Book"

5. **Confirmation**
   - You'll get a booking reference ID
   - Navigate to "My Bookings" to see your ticket

## Available Routes

1. `/` - Home page with search
2. `/trains` - List of available trains
3. `/passenger-details` - Enter passenger information
4. `/booking-summary` - Review and confirm booking
5. `/booking-confirmation` - Booking confirmation page
6. `/my-bookings` - View all your bookings
7. `/ticket-availability` - Check 15-day availability

## Sample Train Data Available

1. **Mumbai ↔ Delhi**
   - Rajdhani Express (₹3500)

2. **Delhi ↔ Jaipur**
   - Shatabdi Express (₹1200)

3. **Mumbai ↔ Pune**
   - Mumbai Local Express (₹800)

4. **Delhi ↔ Kolkata**
   - Howrah Mail (₹2800)

5. **Mumbai ↔ Chennai**
   - Chennai Express (₹3200)

6. **Chennai ↔ Bangalore**
   - Bangalore Local (₹1500)

## Features to Try

### 1. Search & Filter
- Try different source/destination combinations
- The app will show only trains that match your criteria

### 2. Check Availability
- Click on a train to see 15-day availability calendar
- See seat availability by class

### 3. Book Multiple Passengers
- Try booking for 2-6 passengers at once
- Each passenger needs unique email and phone

### 4. View Booking History
- Navigate to "My Bookings" after completing a booking
- See all your confirmations with status

### 5. Payment Method Selection
- Card, UPI, or Net Banking options available
- All are simulated (no real payment processing)

## Keyboard Shortcuts

- Form inputs support standard keyboard navigation
- Date picker supports arrow keys
- Tab through form fields

## Browser DevTools

Press `F12` to open Developer Tools and inspect:
- Component structure in Elements tab
- Network requests in Network tab
- Console for any errors

## Responsive Design

Try resizing your browser window to see how the app responds:
- Desktop: Full width with all features
- Tablet (768px): Optimized grid layout
- Mobile (< 768px): Stacked single-column layout

## Clearing Data

- All bookings are stored in browser memory
- Refresh browser clears all data
- No persistent storage in this demo version

## Troubleshooting

### Issue: Port 4200 already in use
```bash
ng serve --port 4300
```

### Issue: Module not found error
```bash
npm install
npm start
```

### Issue: Styles not loading
- Press Ctrl+Shift+R (hard refresh) to clear cache
- Clear browser cache if needed

## Project Building

Create a production build:
```bash
npm run build
```

Build output will be in `dist/train-reservation-system` directory

## Code Structure Overview

- **Components**: Reusable UI components (ticket availability)
- **Pages**: Full page components (home, train-list, passenger-details, etc.)
- **Models**: TypeScript interfaces for data structures
- **Services**: Business logic and API calls (TrainService)
- **Routing**: Navigation configuration (app.routes.ts)
- **Styles**: Global and component-specific CSS

## Next Steps

### For Development
- Modify components to add new features
- Create additional pages or components
- Integrate with backend API

### For Backend Integration
- Replace TrainService methods with API calls
- Add authentication service
- Implement real payment processing

### For Deployment
- Build the project: `npm run build`
- Deploy the `dist` folder to any static hosting service
- Configure environment variables as needed

## Need Help?

Refer to:
- README.md for detailed documentation
- Component files for code examples
- TrainService for understanding data flow
- Component templates for styling patterns

---

**Happy Booking!** 🚂✨

Enjoy exploring the Train Reservation System!
