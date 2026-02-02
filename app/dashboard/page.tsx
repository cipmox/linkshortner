import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect('/');
  }

  return (
    <main className="flex flex-col gap-6 px-6 py-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Manage your shortened links here.
        </p>
      </div>
      <div className="rounded-lg border border-border bg-card p-6">
        <p className="text-foreground">
          Welcome! You are now authenticated.
        </p>
      </div>
    </main>
  );
}
