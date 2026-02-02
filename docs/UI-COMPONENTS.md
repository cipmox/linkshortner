# UI Components - shadcn/ui Standards

This document outlines standards for building UI components using shadcn/ui in the Link Shortener application.

## Principles

- **Use shadcn/ui exclusively** - All UI elements must use shadcn/ui components, never custom components
- **Composition over creation** - Combine existing shadcn/ui components to build features
- **Type-safe props** - Use TypeScript interfaces for all component props
- **Tailwind CSS utilities** - Use Tailwind for styling and customization

## Component Usage

### Installation & Setup

shadcn/ui components are pre-installed via `components.json` configuration. To add new components:

```bash
npx shadcn-ui@latest add [component-name]
```

This generates typed component files in `/components/ui/`.

### Importing Components

Import shadcn/ui components from the `/components/ui` directory:

```typescript
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
```

### Common Components

**Buttons & Interactions**
- `Button` - Primary action button with variants (default, destructive, outline, ghost)
- `IconButton` - Button with icon support
- `Dialog` - Modal dialog for confirmations/forms
- `AlertDialog` - Alert dialogs for destructive actions

**Forms & Input**
- `Input` - Text input field
- `Label` - Form field labels
- `Select` - Dropdown selection
- `Checkbox` - Toggle checkbox
- `RadioGroup` - Radio button selection
- `Textarea` - Multi-line text input

**Layout & Display**
- `Card` - Content container with CardContent, CardHeader, CardTitle, CardDescription
- `Badge` - Status indicators and tags
- `Avatar` - User avatars with fallbacks
- `Skeleton` - Loading placeholder

**Navigation & Feedback**
- `Tabs` - Tab navigation
- `Breadcrumb` - Navigation breadcrumb
- `Toast` - Notifications (use `useToast` hook)
- `Progress` - Progress indicators
- `Popover` - Contextual popover
- `Tooltip` - Hover tooltips

## Component Composition Patterns

### Creating Feature Components

Compose shadcn/ui components to build feature-specific components. Keep these in `/components/`:

```typescript
// components/LinkCard.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface LinkCardProps {
  title: string;
  url: string;
  shortCode: string;
  createdAt: Date;
  views: number;
}

export function LinkCard({ title, url, shortCode, createdAt, views }: LinkCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-gray-600 truncate">{url}</p>
        <div className="flex items-center justify-between">
          <Badge variant="secondary">{shortCode}</Badge>
          <span className="text-sm text-gray-500">{views} views</span>
        </div>
        <Button variant="outline" size="sm" className="w-full">
          Copy Link
        </Button>
      </CardContent>
    </Card>
  );
}
```

### Client Components with Interaction

Use `'use client'` when component needs interactivity:

```typescript
// components/LinkForm.tsx
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export function LinkForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Handle submission
      toast({
        title: 'Success',
        description: 'Link created successfully',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to create link',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="url">Original URL</Label>
        <Input id="url" type="url" placeholder="https://example.com" required />
      </div>
      <Button type="submit" disabled={isLoading}>
        {isLoading ? 'Creating...' : 'Create Short Link'}
      </Button>
    </form>
  );
}
```

## Styling with Tailwind CSS

### Class Management

Use `clsx` for conditional classes:

```typescript
import { clsx } from 'clsx';

<Button
  className={clsx(
    'w-full',
    isActive && 'bg-blue-500'
  )}
>
  Click me
</Button>
```

Use `twMerge` to override Tailwind classes safely:

```typescript
import { twMerge } from 'tailwind-merge';

const customButtonClass = twMerge(
  'px-4 py-2 rounded-lg',
  'bg-blue-500 text-white', // Overrides default
);
```

### Spacing & Layout

Use consistent spacing:
- `space-y-2`, `space-y-3`, `space-y-4` - Vertical spacing
- `space-x-2`, `space-x-3`, `space-x-4` - Horizontal spacing
- `gap-2`, `gap-3`, `gap-4` - Grid/flex gaps

### Colors & Variants

shadcn/ui uses semantic variants. Always use variant props:

```typescript
<Button variant="default">Primary Action</Button>
<Button variant="outline">Secondary Action</Button>
<Button variant="ghost">Tertiary Action</Button>
<Button variant="destructive">Delete</Button>

<Badge variant="default">Active</Badge>
<Badge variant="secondary">Inactive</Badge>
```

### Typography

Use Tailwind text utilities with semantic meaning:

```typescript
<h1 className="text-3xl font-bold">Heading 1</h1>
<h2 className="text-2xl font-semibold">Heading 2</h2>
<p className="text-sm text-gray-600">Body text</p>
<span className="text-xs text-gray-500">Helper text</span>
```

## Dialog & Modal Patterns

```typescript
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

export function EditLinkDialog({ linkId }: { linkId: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Edit Link
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Link</DialogTitle>
            <DialogDescription>
              Update your link details below
            </DialogDescription>
          </DialogHeader>
          {/* Form content here */}
        </DialogContent>
      </Dialog>
    </>
  );
}
```

## Form Patterns

```typescript
'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export function CreateLinkForm() {
  const { toast } = useToast();

  async function handleSubmit(formData: FormData) {
    try {
      const url = formData.get('url');
      // Submit to API
      toast({
        title: 'Success',
        description: 'Link created',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to create link',
        variant: 'destructive',
      });
    }
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="url">URL</Label>
        <Input id="url" name="url" type="url" required />
      </div>
      <Button type="submit" className="w-full">
        Create
      </Button>
    </form>
  );
}
```

## Loading & Skeleton States

Use Skeleton component for loading states:

```typescript
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';

export function LinkCardSkeleton() {
  return (
    <Card>
      <CardContent className="pt-6 space-y-3">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-8 w-20" />
      </CardContent>
    </Card>
  );
}
```

## Accessibility

All shadcn/ui components follow WCAG standards. Ensure:

- **Form labels** - Always use `<Label>` with `htmlFor` attribute
- **ARIA attributes** - Buttons and interactive elements have proper roles
- **Focus management** - Dialogs trap focus appropriately
- **Keyboard navigation** - All components support keyboard interaction

Example:

```typescript
<div className="space-y-2">
  <Label htmlFor="email">Email Address</Label>
  <Input id="email" type="email" placeholder="you@example.com" />
</div>
```

## Component Props & Types

All shadcn/ui components are fully typed. IntelliSense will show available props:

```typescript
// Input component
<Input
  type="text"
  placeholder="Enter text"
  disabled={false}
  className="custom-class"
  onChange={(e) => console.log(e.target.value)}
/>

// Button component
<Button
  variant="default" // 'default' | 'destructive' | 'outline' | 'ghost' | 'secondary'
  size="default" // 'default' | 'sm' | 'lg'
  asChild={false}
  disabled={false}
  onClick={() => {}}
>
  Click
</Button>
```

## Best Practices

1. **Prefer composition** - Build complex UIs by combining simple components
2. **Use variant props** - Instead of custom styling, use built-in variants
3. **Keep components focused** - One responsibility per component
4. **Type props explicitly** - Define component interfaces clearly
5. **Avoid overriding styles** - Use variant props when possible
6. **Use `asChild` for flexibility** - Some components accept `asChild` prop to change rendered element
7. **Test accessibility** - Use keyboard and screen readers to verify
8. **Keep component tree shallow** - Avoid excessive nesting

## Resources

- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Component Gallery](https://ui.shadcn.com/docs/components/accordion)

## Checklist

When creating components with shadcn/ui:

- [ ] Using only shadcn/ui components (no custom HTML elements for UI)
- [ ] TypeScript types defined for all props
- [ ] Proper Tailwind classes for styling
- [ ] Accessibility considerations (labels, ARIA attributes)
- [ ] Client-side interactivity marked with `'use client'` when needed
- [ ] Error handling with toast notifications
- [ ] Loading states with Skeleton components
- [ ] Proper component composition and reusability
