'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { handleEnquiry, EnquiryFormSchema } from '@/app/actions';
import type { EnquiryFormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Lightbulb, ArrowRight, Sun, DollarSign } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Lightbulb className="mr-2 h-4 w-4" />}
      Get Suggestion
    </Button>
  );
}

export function EnquiryForm() {
  const { toast } = useToast();
  const initialState: EnquiryFormState = { message: '' };
  const [state, formAction] = useFormState(handleEnquiry, initialState);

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
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Your Information</CardTitle>
          <CardDescription>All fields are required for an accurate suggestion.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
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
                className="min-h-[100px]"
              />
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      
      <div>
        {state.data ? (
          <Card className="bg-primary/10 border-primary/50 animate-in fade-in-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-6 h-6 text-primary" />
                AI-Powered Suggestion
              </CardTitle>
              <CardDescription>{state.data.justification}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="text-center bg-card p-6 rounded-lg">
                    <p className="text-muted-foreground text-sm">Suggested System Size</p>
                    <p className="text-5xl font-bold text-primary">{state.data.suggestedKwCapacity} kW</p>
                </div>

              <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/dashboard/customize">
                  Next: Customize Your System
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="h-full flex flex-col items-center justify-center text-center p-6 bg-card/50 border-dashed">
             <Lightbulb className="w-12 h-12 text-muted-foreground/50 mb-4" />
             <h3 className="text-lg font-medium text-muted-foreground">Your suggestion will appear here</h3>
             <p className="text-sm text-muted-foreground/80">Fill out the form to get started.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
