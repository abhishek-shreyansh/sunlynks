import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlayCircle } from 'lucide-react';

const educationVideos = [
  {
    title: 'Solar Power 101: How It Works',
    description: 'A beginner-friendly guide to understanding photovoltaic technology.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'solar panels diagram',
  },
  {
    title: 'The Financial Benefits of Going Solar',
    description: 'Learn about tax credits, net metering, and long-term savings.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'piggy bank sun',
  },
  {
    title: 'Choosing the Right Solar Panels',
    description: 'Monocrystalline vs. Polycrystalline: What\'s the difference?',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'comparing products',
  },
  {
    title: 'Inverters: The Brains of Your System',
    description: 'Understand the role of string inverters, microinverters, and power optimizers.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'electronic circuit',
  },
   {
    title: 'Solar Panel Maintenance Tips',
    description: 'Keep your system running at peak efficiency with these simple tips.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'person cleaning',
  },
  {
    title: 'Understanding Your Electricity Bill',
    description: 'A quick guide to reading your utility bill and tracking energy usage.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'electricity bill document',
  },
];

export default function EducationPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-6 font-headline">Solar Education</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {educationVideos.map((video) => (
          <Card key={video.title} className="overflow-hidden group cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1">
            <CardHeader className="p-0">
              <div className="relative">
                <Image
                  src={video.image}
                  width="600"
                  height="400"
                  alt={video.title}
                  data-ai-hint={video.aiHint}
                  className="w-full aspect-video object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayCircle className="w-16 h-16 text-white/80" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <CardTitle className="text-lg font-semibold">{video.title}</CardTitle>
              <CardDescription className="mt-2 text-sm">{video.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
