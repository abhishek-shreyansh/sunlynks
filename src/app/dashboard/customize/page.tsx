import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Star, StarHalf } from 'lucide-react';

const panels = [
  { brand: 'SunPower', price: '$750/panel', rating: 5, efficiency: '22.8%' },
  { brand: 'REC', price: '$680/panel', rating: 4.5, efficiency: '21.7%' },
  { brand: 'Panasonic', price: '$720/panel', rating: 4.5, efficiency: '22.2%' },
  { brand: 'Q CELLS', price: '$650/panel', rating: 4, efficiency: '21.4%' },
];

const inverters = [
  { brand: 'Enphase', price: '$400/microinverter', rating: 5, type: 'Microinverter' },
  { brand: 'SolarEdge', price: '$1800 (with optimizers)', rating: 4.5, type: 'String + Optimizers' },
  { brand: 'SMA', price: '$1500', rating: 4, type: 'String Inverter' },
  { brand: 'Tesla', price: '$5500 (with battery)', rating: 4.5, type: 'Hybrid Inverter' },
];

const Rating = ({ rating }: { rating: number }) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    return (
        <div className="flex items-center text-primary">
            {[...Array(fullStars)].map((_, i) => <Star key={`full-${i}`} className="w-4 h-4 fill-current" />)}
            {halfStar && <StarHalf className="w-4 h-4 fill-current" />}
            {[...Array(emptyStars)].map((_, i) => <Star key={`empty-${i}`} className="w-4 h-4 text-muted-foreground/30 fill-current" />)}
        </div>
    );
};

export default function CustomizePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-6 font-headline">Customize Your Solar System</h1>
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Choose Your Solar Panels</h2>
          <RadioGroup defaultValue={panels[0].brand} className="grid gap-4">
            {panels.map((panel) => (
              <Card key={panel.brand}>
                <CardContent className="p-4 flex items-center gap-4">
                  <RadioGroupItem value={panel.brand} id={`panel-${panel.brand}`} />
                  <Label htmlFor={`panel-${panel.brand}`} className="flex-1 cursor-pointer">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="font-semibold">{panel.brand}</p>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Rating rating={panel.rating} />
                                <span>({panel.rating})</span>
                            </div>
                        </div>
                        <div className="text-right">
                             <p className="font-bold text-lg">{panel.price}</p>
                             <p className="text-sm text-muted-foreground">Efficiency: {panel.efficiency}</p>
                        </div>
                    </div>
                  </Label>
                </CardContent>
              </Card>
            ))}
          </RadioGroup>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-4">Choose Your Inverter</h2>
           <RadioGroup defaultValue={inverters[0].brand} className="grid gap-4">
            {inverters.map((inverter) => (
              <Card key={inverter.brand}>
                <CardContent className="p-4 flex items-center gap-4">
                  <RadioGroupItem value={inverter.brand} id={`inverter-${inverter.brand}`} />
                  <Label htmlFor={`inverter-${inverter.brand}`} className="flex-1 cursor-pointer">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="font-semibold">{inverter.brand}</p>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Rating rating={inverter.rating} />
                                <span>({inverter.rating})</span>
                            </div>
                        </div>
                        <div className="text-right">
                             <p className="font-bold text-lg">{inverter.price}</p>
                             <p className="text-sm text-muted-foreground">{inverter.type}</p>
                        </div>
                    </div>
                  </Label>
                </CardContent>
              </Card>
            ))}
          </RadioGroup>
        </div>
      </div>
       <div className="mt-8 flex justify-end">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">Finalize & Request Proposals</Button>
       </div>
    </div>
  );
}
