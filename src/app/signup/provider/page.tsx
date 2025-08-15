import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Wrench } from "lucide-react"

export default function ProviderSignupPage() {
  return (
    <div className="flex items-center justify-center min-h-screen py-12">
      <Card className="mx-auto max-w-md">
        <CardHeader className="space-y-1 text-center">
          <Link href="/" className="inline-block mx-auto" aria-label="Home">
            <Wrench className="w-12 h-12 text-primary" />
          </Link>
          <CardTitle className="text-2xl font-bold">Installer Registration</CardTitle>
          <CardDescription>Join our network of certified solar professionals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="company-name">Company Name</Label>
              <Input id="company-name" placeholder="Solar Pro Inc." required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Contact Email</Label>
              <Input id="email" type="email" placeholder="contact@solarpro.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="service-areas">Service Areas</Label>
              <Textarea id="service-areas" placeholder="e.g., San Francisco Bay Area, Los Angeles County" required />
            </div>
             <div className="space-y-2">
              <Label htmlFor="certifications">Certifications</Label>
              <Textarea id="certifications" placeholder="e.g., NABCEP Certified, Licensed Electrician C-10" required />
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Register Company
            </Button>
          </div>
          <div className="mt-4 text-center text-sm">
            Not an installer?{" "}
            <Link href="/signup" className="underline">
              Create a homeowner account
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
