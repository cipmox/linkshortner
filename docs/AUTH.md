# Authentication Guidelines

This document outlines all authentication and authorization standards for the Link Shortener application.

## Overview

**Authentication and authorization for this application is exclusively handled by Clerk.** No alternative authentication methods are permitted.

## Core Principles

1. **Single Auth Provider** - Clerk is the only authentication service used
2. **Protected Routes** - Routes that require authentication must enforce access control
3. **Modal-Based Auth** - Sign in and sign up flows always use Clerk modals
4. **User Redirection** - Authenticated users are redirected appropriately based on page context

## Implementation Standards

### Protected Routes

The `/dashboard` route is protected and requires user authentication. Access control must be implemented using `@clerk/nextjs` middleware or Clerk's React components.

**Implementation pattern:**
```typescript
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/');
  }
  
  // Dashboard content here
}
```

### Homepage Redirect Logic

If an authenticated user attempts to access the homepage (`/`), they must be automatically redirected to the `/dashboard` page.

**Implementation pattern:**
```typescript
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function HomePage() {
  const { userId } = await auth();
  
  if (userId) {
    redirect('/dashboard');
  }
  
  // Public homepage content for logged-out users
}
```

### Sign In and Sign Up Modals

All sign in and sign up flows must use Clerk's modal components. These must not be full-page redirects.

**For client components:**
```typescript
'use client';

import { SignInButton, SignUpButton } from '@clerk/nextjs';

export function AuthButtons() {
  return (
    <>
      <SignInButton mode="modal" />
      <SignUpButton mode="modal" />
    </>
  );
}
```

**For server components requiring modal triggers:**
Wrap trigger elements in client components that use `SignInButton` or `SignUpButton` with `mode="modal"`.

### User Context Access

Use `@clerk/nextjs` hooks and utilities to access user information:

**In server components:**
```typescript
import { auth } from '@clerk/nextjs/server';

export default async function MyComponent() {
  const { userId, sessionId } = await auth();
  // Use userId and sessionId as needed
}
```

**In client components:**
```typescript
'use client';

import { useAuth, useUser } from '@clerk/nextjs';

export function MyClientComponent() {
  const { userId, isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();
  
  if (!isLoaded) return <div>Loading...</div>;
  if (!isSignedIn) return <div>Not signed in</div>;
  
  return <div>Welcome {user?.firstName}</div>;
}
```

## Environment Variables

The following environment variables must be set for Clerk integration:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=<your-publishable-key>
CLERK_SECRET_KEY=<your-secret-key>
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

## Middleware Configuration

If additional route protection or user validation is needed beyond Clerk's built-in functionality, implement via Clerk's middleware:

```typescript
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

const isProtectedRoute = createRouteMatcher(['/dashboard(.*)']);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)'],
};
```

## Security Considerations

1. **Never store passwords** - Clerk handles all credential management
2. **Use session tokens** - Clerk manages session security automatically
3. **Validate on backend** - Always verify `userId` from `auth()` when accessing protected resources
4. **No hardcoded credentials** - All authentication tokens come from environment variables

## Code Review Checklist for Auth

When reviewing authentication-related code:

- [ ] Uses only Clerk for authentication
- [ ] Protected routes verify `userId` exists
- [ ] Homepage redirects authenticated users to `/dashboard`
- [ ] Sign in/sign up use `mode="modal"`
- [ ] No custom auth logic or alternative providers
- [ ] Environment variables properly configured
- [ ] Session validation on protected API routes
- [ ] User context accessed via proper Clerk utilities

## Common Patterns

### Check if User is Authenticated (Server)
```typescript
const { userId } = await auth();
const isAuthenticated = !!userId;
```

### Check if User is Authenticated (Client)
```typescript
const { isLoaded, isSignedIn } = useAuth();
if (!isLoaded) return null;
return isSignedIn ? <Dashboard /> : <SignIn />;
```

### Protect API Routes
```typescript
import { auth } from '@clerk/nextjs/server';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { userId } = await auth();
  
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  // Protected route logic
}
```

### Redirect Non-Authenticated Users
```typescript
if (!userId) {
  redirect('/');
}
```

## Clerk Documentation References

- [Clerk Next.js Integration](https://clerk.com/docs/quickstarts/nextjs)
- [Clerk Authentication Methods](https://clerk.com/docs/authentication)
- [Clerk Middleware](https://clerk.com/docs/references/nextjs/clerk-middleware)
- [Sign In & Sign Up Components](https://clerk.com/docs/components/authentication/sign-in)

