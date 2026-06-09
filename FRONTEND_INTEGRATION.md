# Frontend Integration Guide - RBAC System

## Quick Start - Implementing UI Components

### 1. Admin Dashboard Components

#### Create Campaign Form
```typescript
// components/admin/CreateCampaignForm.tsx
import { useState } from 'react';

export function CreateCampaignForm() {
  const [formData, setFormData] = useState({
    slug: '',
    title: '',
    tag: '',
    tagColor: '#2C8AEF',
    image: '',
    goal: 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const token = await getCurrentUser?.getIdToken(); // From Firebase
    
    const response = await fetch('/api/campaigns', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      alert('Campaign created successfully!');
      setFormData({
        slug: '',
        title: '',
        tag: '',
        tagColor: '#2C8AEF',
        image: '',
        goal: 0,
      });
    } else {
      alert('Failed to create campaign');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields... */}
    </form>
  );
}
```

#### Create Event Form
```typescript
// components/admin/CreateEventForm.tsx
export function CreateEventForm() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    location: '',
    date: '',
    time: '',
    tag: '',
    tagColor: '#2C8AEF',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const token = await getCurrentUser?.getIdToken();
    
    const response = await fetch('/api/events', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      alert('Event created successfully!');
      // Reset form
    } else {
      alert('Failed to create event');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields... */}
    </form>
  );
}
```

### 2. User Dashboard Components

#### Dashboard Stats
```typescript
// components/user/DashboardStats.tsx
import { useEffect, useState } from 'react';

interface DashboardData {
  stats: {
    totalEventsRegistered: number;
    totalDonationAmount: number;
    totalDonations: number;
    totalCampaignsCreated: number;
  };
  registeredEvents: Array<{
    registrationId: string;
    eventId: string;
    eventTitle: string;
    eventDate: string;
    eventLocation: string;
    registeredAt: string;
    status: string;
  }>;
  donations: any[];
  createdCampaigns: any[];
}

export function DashboardStats() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = await getCurrentUser?.getIdToken();
      
      const response = await fetch('/api/user/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setDashboard(data);
      }
      
      setLoading(false);
    };

    fetchDashboard();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (!dashboard) return <div>Failed to load dashboard</div>;

  return (
    <div className="dashboard">
      <h2>Welcome to Your Dashboard</h2>
      
      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Events Registered</h3>
          <p className="stat-value">{dashboard.stats.totalEventsRegistered}</p>
        </div>
        <div className="stat-card">
          <h3>Total Donations</h3>
          <p className="stat-value">৳{dashboard.stats.totalDonationAmount}</p>
        </div>
      </div>

      {/* Registered Events */}
      <section className="registered-events">
        <h3>Your Registered Events</h3>
        <ul>
          {dashboard.registeredEvents.map((event) => (
            <li key={event.registrationId}>
              <div>
                <h4>{event.eventTitle}</h4>
                <p>{new Date(event.eventDate).toLocaleDateString()}</p>
                <p>{event.eventLocation}</p>
              </div>
              <button 
                onClick={() => cancelRegistration(event.registrationId)}
              >
                Cancel Registration
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Donations */}
      <section className="donations">
        <h3>Your Donations</h3>
        <ul>
          {dashboard.donations.map((donation, idx) => (
            <li key={idx}>
              <p>৳{donation.amount} to {donation.campaignSlug}</p>
              <p>{new Date(donation.donatedAt).toLocaleDateString()}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

async function cancelRegistration(registrationId: string) {
  const token = await getCurrentUser?.getIdToken();
  
  const response = await fetch('/api/events/register/cancel', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({ registrationId }),
  });

  if (response.ok) {
    alert('Registration cancelled successfully');
    // Refresh dashboard
    window.location.reload();
  } else {
    alert('Failed to cancel registration');
  }
}
```

### 3. Profile Settings Component

```typescript
// components/user/ProfileSettings.tsx
import { useEffect, useState } from 'react';

export function ProfileSettings() {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = await getCurrentUser?.getIdToken();
      
      const response = await fetch('/api/user', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setProfile({
          name: data.name || '',
          email: data.email || '',
        });
      }
    };

    fetchProfile();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const token = await getCurrentUser?.getIdToken();
    
    const response = await fetch('/api/user', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(profile),
    });

    setSaving(false);

    if (response.ok) {
      alert('Profile updated successfully!');
    } else {
      alert('Failed to update profile');
    }
  };

  return (
    <form onSubmit={handleSave}>
      <div>
        <label>Name</label>
        <input
          type="text"
          value={profile.name}
          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
        />
      </div>
      <div>
        <label>Email</label>
        <input
          type="email"
          value={profile.email}
          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
        />
      </div>
      <button type="submit" disabled={saving}>
        {saving ? 'Saving...' : 'Save Changes'}
      </button>
    </form>
  );
}
```

### 4. Role-Based Navigation

```typescript
// hooks/useUserRole.ts
import { useEffect, useState } from 'react';

export function useUserRole() {
  const [role, setRole] = useState<'ADMIN' | 'USER' | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRole = async () => {
      const token = await getCurrentUser?.getIdToken();
      
      const response = await fetch('/api/user/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setRole(data.user.role);
      }
      
      setLoading(false);
    };

    fetchRole();
  }, []);

  return { role, loading };
}
```

```typescript
// components/Navbar.tsx
import { useUserRole } from '@/hooks/useUserRole';

export function Navbar() {
  const { role } = useUserRole();

  return (
    <nav>
      {/* Regular nav items */}
      
      {role === 'ADMIN' && (
        <>
          <a href="/admin/campaigns">Manage Campaigns</a>
          <a href="/admin/events">Manage Events</a>
        </>
      )}
      
      {role && (
        <>
          <a href="/dashboard">Dashboard</a>
          <a href="/settings">Settings</a>
        </>
      )}
    </nav>
  );
}
```

## Pages to Create

### For Admins
1. **Admin Dashboard** (`/admin`)
   - Overview of campaigns and events
   - Quick stats

2. **Campaign Management** (`/admin/campaigns`)
   - List of all campaigns
   - Create/Edit/Delete buttons
   - Form modal or separate page

3. **Event Management** (`/admin/events`)
   - List of all events
   - Create/Edit/Delete buttons
   - Form modal or separate page

### For Users
1. **User Dashboard** (`/dashboard`)
   - Display dashboard stats
   - Registered events with cancellation
   - Donation history

2. **Profile Settings** (`/settings` or `/dashboard/settings`)
   - Update name and email
   - Profile picture (optional future feature)

## Best Practices

1. **Token Management**
   ```typescript
   // Always get fresh token for API calls
   const token = await user.getIdToken();
   ```

2. **Error Handling**
   ```typescript
   if (response.status === 403) {
     // Show "You don't have permission" message
   } else if (response.status === 401) {
     // Redirect to login
   } else if (response.status === 500) {
     // Show server error
   }
   ```

3. **Loading States**
   - Always show loading indicators during API calls
   - Disable buttons while loading

4. **Validation**
   - Validate form data before sending
   - Show validation errors to user

5. **Optimistic Updates**
   - Consider updating UI before server confirms (if appropriate)

## Testing Credentials

### Admin Users
- Email: `admin@fundrising.com` (Password: Set in Firebase)
- Email: `manager@fundrising.com` (Password: Set in Firebase)

### Regular Users
- Any of the seeded users (firebase-user-1 through firebase-user-15)
