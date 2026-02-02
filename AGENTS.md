# Agent Instructions for Link Shortener

This document contains comprehensive instructions for Large Language Models (LLMs) working on the Link Shortener project. These guidelines ensure consistency in code quality, style, and architectural decisions.

## ⚠️ CRITICAL: Read Documentation BEFORE Generating Code

**Before writing ANY code, you MUST read the relevant individual instruction files in the `/docs` directory.** These files contain essential standards, patterns, and requirements for their specific domains. Failure to read them will result in code that violates project standards.

Do not assume you know the patterns—always verify by reading the appropriate documentation files first.

## Quick Start

This project is a **URL shortener application** built with:
- **Frontend**: React 19 + Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4
- **Database**: PostgreSQL (Neon serverless)
- **ORM**: Drizzle ORM
- **Auth**: Clerk
- **Language**: TypeScript (strict mode)

## Documentation Index

**ALWAYS refer to the relevant .md file in `/docs` BEFORE generating ANY code.** Each domain has specific standards and patterns you must follow.

The full agent instructions are organized into separate documentation files in the `/docs`:

- [AUTH.md](docs/AUTH.md) - Authentication and authorization standards using Clerk
- [UI-COMPONENTS.md](docs/UI-COMPONENTS.md) - UI components using shadcn/ui and Tailwind CSS


## Key Principles

### 1. Type Safety
- **Always use TypeScript** - No `any` types
- **Strict mode enabled** - Leverage compiler strictness
- **Infer types** - Use Drizzle's type inference and TypeScript inference
- **Explicit over implicit** - Clear type annotations for all exports

### 2. Code Quality
- **Pass all linting** - ESLint must pass without warnings
- **Maintain consistency** - Follow established patterns
- **Keep it simple** - KISS principle
- **DRY principle** - Don't repeat yourself

### 3. Developer Experience
- **Clear file organization** - Easy to find code
- **Self-documenting code** - Obvious intent and logic
- **Minimal comments** - Code should be clear enough to not need comments
- **Standard patterns** - Familiar structures and approaches

### 4. Performance
- **Server components by default** - Use client components only when needed
- **Optimize queries** - Use indexes, limits, and proper filtering
- **Lazy load when possible** - Dynamic imports for large components
- **Minimize bundle size** - Be conscious of dependencies

## Common Development Tasks

### Creating a New Page/Route
1. Create directory structure in `/app` (e.g., `app/dashboard/`)
2. Create `page.tsx` with server component
3. Use `layout.tsx` if shared layout needed
4. Import components and utilities using `@/` alias
5. Follow component guidelines from [COMPONENTS.md](docs/COMPONENTS.md)

### Adding a Database Table
1. Define schema in `db/schema.ts`
2. Generate migration: `npx drizzle-kit generate`
3. Review generated SQL
4. Run migration: `npx drizzle-kit migrate`
5. Add query helpers to `db/index.ts`
6. Export types using type inference
7. Use helpers in routes/components

### Creating a Reusable Component
1. Place in `/components` directory
2. Follow structure from [COMPONENTS.md](docs/COMPONENTS.md)
3. Define props interface
4. Export component with TypeScript types
5. Use in server components via imports
6. Mark with `'use client'` only if needed

### Querying the Database
1. Use helper functions from `db/index.ts`
2. Never raw SQL unless necessary
3. Always handle errors
4. Use type inference for results
5. See examples in [DATABASE.md](docs/DATABASE.md)

### Styling Components
1. Use Tailwind utility classes
2. Use `clsx` for conditionals
3. Use `twMerge` for class merging
4. Use CVA for complex variants
5. Follow organization in [CODE_STYLE.md](docs/CODE_STYLE.md)

## Code Review Checklist

When working on code, ensure:

- [ ] **TypeScript**: All types properly defined, no `any`
- [ ] **Linting**: Code passes ESLint without warnings
- [ ] **Naming**: Follows conventions in [CODE_STYLE.md](docs/CODE_STYLE.md)
- [ ] **Structure**: Organized per [PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md)
- [ ] **Database**: Uses helpers, proper error handling
- [ ] **Components**: Follow patterns in [COMPONENTS.md](docs/COMPONENTS.md)
- [ ] **Imports**: Use `@/` for absolute imports
- [ ] **Tests**: Include basic tests for complex logic
- [ ] **Documentation**: Add JSDoc for public APIs
- [ ] **Performance**: No unnecessary renders, proper memoization

## Environment Setup

### Prerequisites
- Node.js 18+ (recommended: 20.x)
- PostgreSQL database (Neon or local)
- Git for version control

### Initial Setup
```bash
# Install dependencies
npm install

# Set environment variables
cp .env.example .env.local

# Run database migrations
npx drizzle-kit migrate

# Start development
npm run dev
```

### Development Commands
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run start    # Start production server
```

## Common Patterns & Examples

### Data Fetching in Server Components
```typescript
import { db } from '@/db';
import { links } from '@/db/schema';

export default async function LinksPage() {
  const userLinks = await db.query.links.findMany({
    where: eq(links.userId, userId),
  });

  return <LinksList links={userLinks} />;
}
```

### Interactive Client Component
```typescript
'use client';

import { useState } from 'react';

export function LinkSearch() {
  const [query, setQuery] = useState('');

  return (
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search links..."
    />
  );
}
```

### Reusable Component with Props
```typescript
interface CardProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function Card({ title, description, children }: CardProps) {
  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold">{title}</h2>
      {description && <p className="mt-2 text-gray-600">{description}</p>}
      {children}
    </div>
  );
}
```

### API Route
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { getLinkByShortCode } from '@/db';

export async function GET(request: NextRequest) {
  try {
    const shortCode = request.nextUrl.searchParams.get('code');
    if (!shortCode) {
      return NextResponse.json(
        { error: 'Short code required' },
        { status: 400 }
      );
    }

    const link = await getLinkByShortCode(shortCode);
    if (!link) {
      return NextResponse.json(
        { error: 'Link not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(link);
  } catch (error) {
    console.error('Error fetching link:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

## Resources & References

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Drizzle ORM Documentation](https://orm.drizzle.team)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Clerk Documentation](https://clerk.com/docs)

## Updates & Maintenance

This agent instruction document should be reviewed and updated:
- When new technologies are introduced
- When architectural patterns change
- When development practices evolve
- When team standards are refined

Update the relevant file in `/docs` and keep this main file in sync.

## Questions & Clarifications

If you encounter:
- **Unclear requirements** - Ask for clarification
- **Conflicting patterns** - Refer to relevant docs in `/docs`
- **New situation** - Apply nearest existing pattern, document if adding new standard

## Version Information

- **Last Updated**: February 2026
- **Next.js Version**: 16.1.6
- **React Version**: 19.2.3
- **TypeScript Version**: 5
- **Node.js Target**: 18+
