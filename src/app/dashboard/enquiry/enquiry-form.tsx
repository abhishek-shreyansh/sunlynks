'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { handleEnquiry } from '@/app/actions';
import type { EnquiryFormState } from '@/lib/schema';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Lightbulb, ArrowRight, Sun, DollarSign } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Lightbulb className="mr-2 h-4 w-4" />}
      Get AI Suggestion
    </Button>
  );
}

export function EnquiryForm() {
  const { toast } = useToast();
  const initialState: EnquiryFormState = { message: '' };
  const [state, formAction] = useActionState(handleEnquiry, initialState);

  useEffect(() => {
    if (state.message && !state.data) {
        toast({
            variant: "destructive",
            title: "Oops! Something went wrong.",
            description: state.issues ? state.issues.join(', ') : state.message,
        });
    }
  }, [state, toast]);


  return (
    <div className="grid gap-8 md:grid-cols-5">
      <div className="md:col-span-3">
        <Card className="h-full">
            <form action={formAction}>
                <CardHeader>
                    <CardTitle>Your Information</CardTitle>
                    <CardDescription>All fields are required for an accurate suggestion.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                    <Label htmlFor="electricityBill">Average Monthly Electricity Bill ($)</Label>
                    <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="electricityBill" name="electricityBill" type="number" placeholder="e.g., 150" required className="pl-8"/>
                    </div>
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="sunlightHours">Average Daily Sunlight Hours</Label>
                    <div className="relative">
                        <Sun className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="sunlightHours" name="sunlightHours" type="number" placeholder="e.g., 5.5" required className="pl-8"/>
                    </div>
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="roofDetails">Roof Details</Label>
                    <Textarea
                        id="roofDetails"
                        name="roofDetails"
                        placeholder="e.g., South-facing asphalt shingle roof, about 10 years old, with no shade."
                        required
                        className="min-h-[120px]"
                    />
                    </div>
                </CardContent>
                <CardFooter>
                    <SubmitButton />
                </CardFooter>
            </form>
        </Card>
      </div>
      
      <div className="md:col-span-2">
        {state.data ? (
          <Card className="bg-primary/10 border-primary/50 animate-in fade-in-50 flex flex-col h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-6 h-6 text-primary" />
                AI-Powered Suggestion
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-center items-center text-center space-y-4">
                <div className="text-center bg-card p-6 rounded-lg shadow-inner">
                    <p className="text-muted-foreground text-sm">Suggested System Size</p>
                    <p className="text-6xl font-bold text-primary">{state.data.suggestedKwCapacity} kW</p>
                </div>
                 <p className="text-sm text-muted-foreground px-4">{state.data.justification}</p>
            </CardContent>
             <CardFooter>
              <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" size="lg">
                <Link href="/dashboard/customize">
                  Next: Customize Your System
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ) : (
          <Card className="h-full flex flex-col items-center justify-center text-center p-6 bg-card/50 border-dashed">
             <Lightbulb className="w-16 h-16 text-muted-foreground/30 mb-4" />
             <h3 className="text-xl font-medium text-muted-foreground">Your suggestion will appear here</h3>
             <p className="text-sm text-muted-foreground/80 max-w-xs mx-auto">Fill out the form to get an instant, AI-powered recommendation for your home's solar needs.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
