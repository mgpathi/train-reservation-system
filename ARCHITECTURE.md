# Architecture & Design Patterns

## System Architecture

### Layered Architecture

```
┌─────────────────────────────────────┐
│      Presentation Layer             │
│  (Components - UI/View Logic)       │
├─────────────────────────────────────┤
│  Service Layer                      │
│  (Business Logic - TrainService)    │
├─────────────────────────────────────┤
│  Data/Model Layer                   │
│  (Interfaces - train.model.ts)      │
├─────────────────────────────────────┤
│  Routing Layer                      │
│  (Navigation - app.routes.ts)       │
└─────────────────────────────────────┘
```

## Design Patterns Used

### 1. **Singleton Pattern**
```typescript
// TrainService is provided at root level
// Ensures single instance across app
@Injectable({ providedIn: 'root' })
export class TrainService { }
```

### 2. **Observer Pattern (RxJS)**
```typescript
// Services expose observables for components
getTrains(): Observable<Train[]> {
  return new Observable(observer => {
    observer.next(this.trains);
    observer.complete();
  });
}
```

### 3. **State Management Pattern**
```typescript
// BehaviorSubject for reactive state
private bookingSubject = new BehaviorSubject<Booking[]>([]);
public getBookings(): Observable<Booking[]> {
  return this.bookingSubject.asObservable();
}
```

### 4. **Component Composition**
```typescript
// Standalone components with composition
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
```

### 5. **Routing State Pattern**
```typescript
// Pass data via router state
this.router.navigate(['/booking-summary'], {
  queryParams: { trainId: train.id },
  state: { passengers: this.passengers }
});
```

## Data Flow

### Search Flow
```
User Input (Home) 
  ↓
Router navigates to /trains with queryParams
  ↓
TrainList subscribes to route params
  ↓
Calls TrainService.searchTrains()
  ↓
Service filters sample data
  ↓
Returns results Observable
  ↓
Component displays trains
```

### Booking Flow
```
User selects train (TrainList)
  ↓
Router navigates with trainId
  ↓
PassengerDetails form loads
  ↓
User fills details and submits
  ↓
Router navigates to BookingSummary with state
  ↓
Component loads train and passenger info
  ↓
User confirms booking
  ↓
TrainService.bookTicket() called
  ↓
BehaviorSubject updated
  ↓
Router navigates to confirmation
  ↓
Shows booking reference
```

## Component Hierarchy

```
AppComponent (Root)
│
├── AppRouting (Router Outlet)
│   │
│   ├── HomeComponent
│   │   └── SearchForm
│   │
│   ├── TrainListComponent
│   │   └── TrainCard[] (Dynamic)
│   │
│   ├── PassengerDetailsComponent
│   │   └── PassengerForm[] (Dynamic)
│   │
│   ├── BookingSummaryComponent
│   │   ├── TrainInfo
│   │   ├── PassengerList
│   │   └── FareSummary
│   │
│   ├── BookingConfirmationComponent
│   │   ├── ConfirmationMessage
│   │   ├── BookingDetails
│   │   └── ActionButtons
│   │
│   └── MyBookingsComponent
│       └── BookingCard[] (Dynamic)
│
└── AppFooter
```

## Service Architecture

### TrainService Methods

```typescript
// Data retrieval methods
getTrains(): Observable<Train[]>
getTrainById(id: string): Observable<Train | undefined>
searchTrains(source, destination, date): Observable<Train[]>
getTicketAvailability(trainId): Observable<TicketAvailability[]>

// Data modification methods
bookTicket(train, passengers, date): Observable<Booking>

// State management methods
getBookings(): Observable<Booking[]>
getAllBookings(): Booking[]
```

## State Management Flow

```
Service State (Internal)
    ↓
BehaviorSubject (Observable)
    ↓
Component Observable Subscription
    ↓
Template Change Detection
    ↓
UI Update
```

## Routing Architecture

### Route Guards
```
Route → Component → Guard (not implemented)
```

### Query Parameters Flow
```
Source → queryParams object
    ↓
Router.navigate() passes params
    ↓
ActivatedRoute.queryParams in next component
    ↓
Subscribe to get values
```

## Form Architecture

### Reactive Form Pattern
```
Form Model (Component)
    ↓
Template (ngModel binding)
    ↓
Validation Rules
    ↓
Submit Handler
    ↓
Service Call
    ↓
Router Navigation
```

## Styling Architecture

### CSS Strategy
- Global styles in `styles.css`
- Component inline styles (scoped)
- No CSS-in-JS or external frameworks
- Mobile-first responsive design

### Responsive Grid System
```
Mobile (< 600px)
    ↓ Single column, stacked layout
Tablet (600px - 1024px)
    ↓ 2-column grid
Desktop (> 1024px)
    ↓ Full responsive grid
```

## Error Handling

### Validation Pipeline
```
User Input
    ↓
Template Validation (@required, pattern)
    ↓
Component Validation (validateForm())
    ↓
Alert/Error Message
    ↓
Form Submission Allowed/Blocked
```

## Performance Optimization

### Current Optimizations
- Standalone components (Angular 14+)
- Lazy data fetching
- OnPush change detection (can be added)
- Minimal DOM operations
- No external heavy dependencies

### Potential Optimizations
- Route lazy loading
- Virtual scrolling for large lists
- Change detection strategy: OnPush
- Pipe optimization
- Tree-shaking for build

## Security Considerations

### Current Implementation
- No authentication (demo purposes)
- No sensitive data in URL (except IDs)
- Client-side validation only
- No API calls to external services

### Production Recommendations
- Add authentication layer
- Implement authorization guards
- Validate on backend
- Use HTTPS for all communication
- Sanitize user inputs
- Implement rate limiting

## Dependency Injection

```typescript
// Services injected in components
constructor(
  private trainService: TrainService,
  private router: Router,
  private route: ActivatedRoute
) { }
```

## Communication Patterns

### Component to Service
```
Component → Service method call
    ↓
Returns Observable
    ↓
Component subscribes
    ↓
Receives data
```

### Component to Component
```
Via Router State (QueryParams)
    ↓
Via Router Navigation State
    ↓
Via Shared Service
```

### UI State Management
```
Local Component State (properties)
    ↓
Parent → Child (@Input)
    ↓
Child → Parent (events)
    ↓
Shared Service (Global state)
```

## Build & Deployment Architecture

### Build Process
```
TypeScript → Compiled JavaScript
    ↓
CSS → Minified & Bundled
    ↓
Assets → Optimized & Copied
    ↓
Output → dist/train-reservation-system
```

### Production Deployment
```
Build optimized app
    ↓
Upload dist folder
    ↓
Configure web server (static)
    ↓
Enable gzip compression
    ↓
Set cache headers
    ↓
Deploy online
```

## Testing Architecture (Future)

### Unit Testing
```
Services → Jasmine specs
Components → Karma test runner
Pipes → Standalone tests
```

### E2E Testing
```
User workflows → Protractor/Cypress
Integration tests → Full page flows
```

## Scalability Considerations

### Current Limitations
- In-memory data only
- No pagination
- No caching strategy
- Single page app

### For Scale-Up
- Implement backend API
- Add database layer
- Cache frequently accessed data
- Implement lazy loading
- Add pagination for lists
- Implement virtual scrolling

## Code Organization Principles

### Separation of Concerns
- Components handle UI/View logic only
- Services handle business logic
- Models define data structures
- Routes handle navigation

### DRY (Don't Repeat Yourself)
- Reusable components
- Shared services
- Common styles
- Utility functions

### Single Responsibility
- Each component has one purpose
- Each service manages one domain
- Each model represents one entity

## Version Control Strategy

### Branching Model
```
main (production)
    ↑
develop
    ↑
feature/* (feature branches)
```

## Documentation Strategy

- Inline comments for complex logic
- README for setup instructions
- DOCUMENTATION for architecture
- Component template comments
- TypeScript interface documentation

---

This architecture is designed for:
- **Maintainability**: Clear separation of concerns
- **Scalability**: Easy to add new features
- **Testability**: Isolated business logic
- **Reusability**: Component composition
- **Performance**: Optimized data flow

The project can be extended to include backend integration, user authentication, real payment processing, and more advanced features while maintaining this clean architecture.
