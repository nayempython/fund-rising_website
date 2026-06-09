# Implementation Checklist & Setup Instructions

## ✅ Completed Implementation

### Database Changes
- [x] Updated Prisma schema with role-based fields
- [x] Added UserRole enum (ADMIN, USER)
- [x] Added timestamps to models
- [x] Added registration status tracking
- [x] Added event creator tracking

### Authorization System
- [x] Created `/src/lib/auth.ts` with all utility functions
- [x] `requireAdmin()` middleware
- [x] `requireAuth()` middleware
- [x] User role verification

### API Endpoints - Campaigns
- [x] POST /api/campaigns (admin only)
- [x] PUT /api/campaigns/[slug] (admin/creator)
- [x] DELETE /api/campaigns/[slug] (admin only)
- [x] GET /api/campaigns (public)
- [x] GET /api/campaigns/[slug] (public)

### API Endpoints - Events
- [x] POST /api/events (admin only)
- [x] PUT /api/events/[id] (admin only)
- [x] DELETE /api/events/[id] (admin only)
- [x] GET /api/events (public)
- [x] GET /api/events/[id] (public)
- [x] POST /api/events/register/cancel (authenticated)

### API Endpoints - User
- [x] GET /api/user (authenticated)
- [x] PUT /api/user (authenticated)
- [x] GET /api/user/dashboard (authenticated)

### Documentation
- [x] RBAC_GUIDE.md - Complete system documentation
- [x] FRONTEND_INTEGRATION.md - Frontend implementation guide
- [x] This file - Setup instructions

## 🔧 Setup Instructions

### Step 1: Create & Run Migration

```bash
# Generate migration from schema changes
npx prisma migrate dev --name add_rbac_system

# Alternative if not using dev mode
npx prisma migrate deploy
```

### Step 2: Seed Database

```bash
# Run seed script to create admin and user accounts
npx prisma db seed
```

**Created Data:**
- 2 Admin users:
  - `admin@fundrising.com` (uid: admin-user-1)
  - `manager@fundrising.com` (uid: admin-user-2)
- 15 Regular users (firebase-user-1 through firebase-user-15)
- 15 Campaigns (created by different users)
- 13 Events (created by admin users)

### Step 3: Verify Implementation

```bash
# Check database state
npx prisma studio

# This opens a web UI where you can:
# - View all users and their roles
# - View campaigns and events
# - Check relationships
```

### Step 4: Test API Endpoints

#### Get Firebase Token
```bash
# Use Firebase CLI or client SDK to get a token
firebase login
```

#### Test Admin-Only Endpoint
```bash
curl -X POST http://localhost:3000/api/campaigns \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <ADMIN_TOKEN>" \
  -d '{
    "slug": "test-campaign",
    "title": "Test Campaign",
    "tag": "Health",
    "tagColor": "#E63946",
    "image": "https://example.com/image.jpg",
    "goal": 50000
  }'
```

#### Test User-Only Endpoint
```bash
curl -X GET http://localhost:3000/api/user/dashboard \
  -H "Authorization: Bearer <USER_TOKEN>"
```

## 📋 Files Modified/Created

### Schema Changes
- `prisma/schema.prisma` - Updated with RBAC fields

### Seed Data
- `prisma/seed.ts` - Updated with admin and user creation

### Authorization Library
- `src/lib/auth.ts` - NEW - All auth utilities

### API Routes - Campaigns
- `src/app/api/campaigns/route.ts` - Updated with POST, GET
- `src/app/api/campaigns/[slug]/route.ts` - NEW - GET, PUT, DELETE

### API Routes - Events
- `src/app/api/events/route.ts` - Updated with POST, GET
- `src/app/api/events/[id]/route.ts` - NEW - GET, PUT, DELETE
- `src/app/api/events/register/cancel/route.ts` - NEW - POST cancel registration

### API Routes - User
- `src/app/api/user/route.ts` - Updated with GET, PUT
- `src/app/api/user/dashboard/route.ts` - NEW - Dashboard stats

### Documentation
- `RBAC_GUIDE.md` - NEW - Complete RBAC documentation
- `FRONTEND_INTEGRATION.md` - NEW - Frontend component examples
- `IMPLEMENTATION_CHECKLIST.md` - NEW - This file

## 🔑 Key User Accounts

### Admin Credentials
```
Email: admin@fundrising.com
UID: admin-user-1
Role: ADMIN
Permissions: Create/Update/Delete campaigns and events
```

```
Email: manager@fundrising.com
UID: admin-user-2
Role: ADMIN
Permissions: Create/Update/Delete campaigns and events
```

### Regular User Example
```
Email: ahmed.khan@email.com
UID: firebase-user-1
Role: USER
Permissions: View, donate, register for events, update profile
```

## 🚀 Next Steps - Frontend Implementation

1. **Create Admin Pages**
   - `/admin/campaigns` - Campaign management
   - `/admin/events` - Event management
   - Use component examples from FRONTEND_INTEGRATION.md

2. **Create User Pages**
   - `/dashboard` - User dashboard with stats
   - `/dashboard/settings` - Profile settings
   - Update campaign/event detail pages with action buttons

3. **Update Navigation**
   - Show admin menu for admin users only
   - Show dashboard/settings for all users
   - Use `useUserRole()` hook from examples

4. **Implement Role Checks**
   - Check user role before showing edit/delete buttons
   - Disable buttons if user doesn't have permission
   - Show admin-only features only to admins

5. **Error Handling**
   - Handle 401 (Unauthorized) - redirect to login
   - Handle 403 (Forbidden) - show permission denied message
   - Handle 404 (Not Found) - show resource not found
   - Handle 500 (Server Error) - show error message

## ⚠️ Important Notes

1. **Token Requirement**
   - All POST/PUT/DELETE requests require Authorization header
   - Format: `Authorization: Bearer <firebase_token>`

2. **Role Persistence**
   - User role is stored in database, not in Firebase token
   - Always verify role server-side
   - Never trust client-side role claims

3. **Database Constraints**
   - The `createdBy` field in Event must be valid User UID
   - Campaign `userId` must be valid User UID
   - Event deletion cascades to registrations

4. **Testing Admin Features**
   - Create admin user in Firebase console
   - Run migration and seed to add role to database
   - Use admin Firebase token for API calls

## 🐛 Troubleshooting

### Migration Issues
```bash
# If migration fails, reset database (development only!)
npx prisma migrate reset

# This will:
# 1. Drop all tables
# 2. Recreate from latest migration
# 3. Run seed script
```

### Schema Validation Errors
```bash
# Validate schema syntax
npx prisma validate

# Generate new Prisma client
npx prisma generate
```

### Auth Token Issues
```bash
# Clear Firebase auth state
firebase logout
firebase login

# Re-authenticate and get new token
```

## 📞 Support

For detailed API documentation, see `RBAC_GUIDE.md`
For frontend examples and integration steps, see `FRONTEND_INTEGRATION.md`
