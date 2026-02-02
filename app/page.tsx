import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export default async function Home() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 px-6 py-12">
      <div className="flex flex-col items-center gap-4 text-center max-w-2xl">
        <h1 className="text-5xl font-bold tracking-tight text-foreground">
          Welcome to Link-Shortner
        </h1>
        <p className="text-xl text-muted-foreground">
          Create and manage shortened URLs with ease. Sign in to get started.
        </p>
      </div>
      
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
        <SignInButton mode="modal">
          <Button size="lg" variant="default">
            Get Started
          </Button>
        </SignInButton>
        <Button size="lg" variant="outline">
          Learn More
        </Button>
      </div>
    </main>
  );
}
