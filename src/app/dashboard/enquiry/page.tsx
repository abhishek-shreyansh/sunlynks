import { EnquiryForm } from './enquiry-form';

export default function EnquiryPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight font-headline">New Enquiry</h1>
        <p className="text-muted-foreground mt-1">
          Provide your details below to get an AI-powered solar panel capacity suggestion.
        </p>
      </div>
      <EnquiryForm />
    </div>
  );
}
