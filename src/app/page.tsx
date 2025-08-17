import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sun, Zap, Users } from 'lucide-react';
import { LandingHeader } from '@/components/landing-header';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <LandingHeader />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-card">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Your Bridge to a Brighter, Solar-Powered Future
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Sunlynks simplifies your transition to solar energy. Get personalized kW suggestions, compare top brands, and connect with certified installers.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Link href="/dashboard/enquiry">Get a Free Quote</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link href="/signup/provider">For Installers</Link>
                  </Button>
                </div>
              </div>
              <Image
                src="https://placehold.co/600x400.png"
                width="600"
                height="400"
                alt="Hero"
                data-ai-hint="solar panels house"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Our Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">How Sunlynks Works</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We've streamlined the process of going solar into three simple steps.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="rounded-full bg-primary/20 p-3">
                    <Sun className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>1. Assess Your Needs</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Use our AI-powered tool to get an instant kW capacity suggestion based on your energy consumption and local sunlight hours.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                   <div className="rounded-full bg-primary/20 p-3">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>2. Customize System</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Choose from a curated list of high-quality solar panels and inverters. Compare prices, brands, and ratings to build your perfect system.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                   <div className="rounded-full bg-primary/20 p-3">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>3. Connect with Pros</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Receive proposals from certified local technicians and companies ready to bring your solar project to life.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 Sunlynks. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
