# Role-Based Access Control (RBAC) System

## Overview
The FundRising application now implements a comprehensive role-based access control system with two user roles:
- **ADMIN**: Can create, update, and delete campaigns and events
- **USER**: Regular users who can register for events, donate to campaigns, and manage their profile

## User Roles

### Admin Users
- **Permissions:**
  - Create new campaigns
  - Update campaign details
  - Delete campaigns
  - Create new events
  - Update event details
  - Delete events
  - View all system data

- **Admin accounts (for testing):**
  - Email: `admin@fundrising.com` (uid: admin-user-1)
  - Email: `manager@fundrising.com` (uid: admin-user-2)

### Regular Users
- **Permissions:**
  - View all campaigns
  - View all events
  - Donate to campaigns
  - Register for events
  - View their dashboard with:
    - Total events registered
    - Total donation amount
    - List of registered events (with cancellation option)
    - List of donations
  - Update their profile (name, email)
  - Cancel event registrations

## Database Schema Updates

### User Model
```prisma
model User {
  uid           String         @id
  email         String
  role          UserRole       @default(USER)
  name          String?
  campaigns     Campaign[]     @relation("UserCampaigns")
  registrations Registration[] @relation("UserRegistrations")
  createdAt     DateTime       @default(now())
  updatedAt     DateTime       @updatedAt
}

enum UserRole {
  ADMIN
  USER
}
```

### Campaign Model
- Added `createdAt` and `updatedAt` timestamps
- Tracks which user created the campaign

### Event Model
- Added `createdBy` field to track which admin created the event
- Added timestamps

### Registration Model
- Added `status` field (ACTIVE, CANCELED)
- Added `canceledAt` timestamp for tracking cancellations

## API Endpoints

### Campaigns

#### GET /api/campaigns
- **Access:** Public
- **Description:** Fetch all campaigns

#### POST /api/campaigns
- **Access:** Admin only
- **Description:** Create a new campaign
- **Request Body:**
  ```json
  {
    "slug": "campaign-slug",
    "title": "Campaign Title",
    "tag": "Category",
    "tagColor": "#FFFFFF",
    "image": "image-url",
    "goal": 50000
  }
  ```

#### GET /api/campaigns/[slug]
- **Access:** Public
- **Description:** Get campaign details

#### PUT /api/campaigns/[slug]
- **Access:** Admin only (or campaign creator)
- **Description:** Update campaign details

#### DELETE /api/campaigns/[slug]
- **Access:** Admin only
- **Description:** Delete a campaign

### Events

#### GET /api/events
- **Access:** Public
- **Description:** Fetch all events

#### POST /api/events
- **Access:** Admin only
- **Description:** Create a new event
- **Request Body:**
  ```json
  {
    "title": "Event Title",
    "description": "Event description",
    "image": "image-url",
    "location": "Event location",
    "date": "2026-06-15",
    "time": "09:00 AM",
    "tag": "Event category",
    "tagColor": "#FFFFFF"
  }
  ```

#### GET /api/events/[id]
- **Access:** Public
- **Description:** Get event details

#### PUT /api/events/[id]
- **Access:** Admin only
- **Description:** Update event details

#### DELETE /api/events/[id]
- **Access:** Admin only
- **Description:** Delete an event and related registrations

#### POST /api/events/register
- **Access:** Authenticated users
- **Description:** Register for an event

#### POST /api/events/register/cancel
- **Access:** Authenticated users
- **Description:** Cancel event registration
- **Request Body:**
  ```json
  {
    "registrationId": "registration-id"
  }
  ```

### User

#### GET /api/user
- **Access:** Authenticated users
- **Description:** Get current user profile with campaigns and registrations

#### PUT /api/user
- **Access:** Authenticated users
- **Description:** Update user profile
- **Request Body:**
  ```json
  {
    "name": "User Name",
    "email": "user@email.com"
  }
  ```

#### GET /api/user/dashboard
- **Access:** Authenticated users
- **Description:** Get comprehensive user dashboard statistics
- **Response:**
  ```json
  {
    "user": {
      "uid": "user-id",
      "email": "user@email.com",
      "name": "User Name",
      "role": "USER"
    },
    "stats": {
      "totalEventsRegistered": 5,
      "totalDonationAmount": 5000,
      "totalDonations": 3,
      "totalCampaignsCreated": 0
    },
    "registeredEvents": [
      {
        "registrationId": "reg-id",
        "eventId": "event-id",
        "eventTitle": "Event Title",
        "eventDate": "2026-06-15",
        "eventLocation": "Location",
        "registeredAt": "2026-05-27T12:00:00Z",
        "status": "ACTIVE"
      }
    ],
    "donations": [],
    "createdCampaigns": []
  }
  ```

## Authentication

### Token-Based Authentication
The system uses Firebase tokens passed via:
1. **Authorization Header:** `Authorization: Bearer <firebase-token>`
2. **Cookies:** Firebase ID token stored in cookies

### Authorization Utilities (`/src/lib/auth.ts`)

#### `getUserFromRequest(req: NextRequest)`
Extracts and validates user information from the request token.

#### `getUserWithRole(uid: string)`
Fetches user data from database including role information.

#### `isAdmin(uid: string)`
Checks if a user has admin role.

#### `requireAdmin(req: NextRequest)`
Middleware that verifies admin access and returns 403 if unauthorized.

#### `requireAuth(req: NextRequest)`
Middleware that verifies user authentication.

## Setup Instructions

### 1. Run Database Migration
```bash
npx prisma migrate dev --name add_rbac_system
```

### 2. Seed Database
```bash
npx prisma db seed
```

This creates:
- 2 admin users
- 15 regular users
- 15 campaigns (created by different users)
- 13 events (created by admin users)

### 3. Admin Credentials for Testing
- **Admin User 1:** `admin@fundrising.com` (uid: admin-user-1)
- **Admin User 2:** `manager@fundrising.com` (uid: admin-user-2)

## Frontend Integration

### For Admin Users
1. Add admin dashboard where admins can:
   - View all campaigns and events
   - Create new campaigns/events using forms
   - Edit existing campaigns/events
   - Delete campaigns/events with confirmation

### For Regular Users
1. Update dashboard to show:
   - Registered events with cancellation button
   - Donation history
   - Profile settings section

### Request Headers
For API calls, include Firebase token:
```typescript
const response = await fetch('/api/endpoint', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${firebaseToken}`
  },
  body: JSON.stringify(data)
});
```

## Error Handling

### Common Error Responses

- **401 Unauthorized:** User not authenticated or invalid token
- **403 Forbidden:** User authenticated but lacks required permissions
- **404 Not Found:** Resource doesn't exist
- **400 Bad Request:** Missing or invalid required fields
- **500 Internal Server Error:** Server error

## Future Enhancements

1. **Role-Based UI:** Show/hide UI elements based on user role
2. **Activity Logging:** Track admin actions for audit trail
3. **Additional Roles:** Support moderator or reviewer roles
4. **Permissions Management:** Granular permission control
5. **Email Notifications:** Notify admins of new events/campaigns
