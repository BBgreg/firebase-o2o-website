import { Check } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import Link from 'next/link';

const features = [
  "The Complete Value Creation Blueprint™ (Proprietary)",
  "Bi-Weekly Owner-2-Owner Strategy & Coaching Calls",
  "Actionable Financial & Operational Dashboards for Clarity",
  "Full Access to our Curated Network of Lenders & Acquirers",
  "Direct 'On-Call' Access to Greg & Dave for Expert Guidance",
  "Guaranteed Outcomes: Predictable Processes & Increased Business Value"
];

export default function OfferSection() {
  return (
    <section id="work-with-us" className="bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-2xl border-2 border-primary/20">
            <CardHeader className="text-center p-8">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-foreground">
                The Value Creation Sprint: Your Path to a Sellable Asset
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg max-w-2xl mx-auto">
                Our 12-month done-with-you intensive designed to systematically transform your business from a stressful job into a high-performance, sellable asset. It's the synthesis of our decades of experience in operational excellence and financial engineering.
              </p>
            </CardHeader>
            <CardContent className="p-8 pt-0">
              <div className="grid md:grid-cols-2 gap-x-8 gap-y-4 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-green-500 mt-1 shrink-0" />
                    <span className="font-medium text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="text-center bg-muted/50 rounded-lg p-6">
                <p className="font-bold text-lg text-foreground">Investment: Maximizing Your Exit Value Starts with a Conversation.</p>
                <Button asChild size="lg" className="mt-4 text-lg px-8 py-6">
                  <Link href="#contact-form">Schedule a Right-Fit Call to Explore Partnership</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}