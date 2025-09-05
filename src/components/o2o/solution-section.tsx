import { Button } from '../ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Map, BarChart, Handshake } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: Map,
    title: "Predictable Value Creation Roadmap",
    description: "A clear, step-by-step plan to identify and execute on the 20% of activities that drive 80% of your company's value, transforming it into a sellable asset."
  },
  {
    icon: BarChart,
    title: "Sustainable Profitability & Cash Flow Engine",
    description: "Implement our proven financial frameworks to stabilize cash flow, systematically increase margins, and strategically fund your profitable growth."
  },
  {
    icon: Handshake,
    title: "Owner-to-Owner Mentorship & Guidance",
    description: "Direct access to founders who have scaled, optimized, and successfully exited businesses just like yours. This is peer-to-peer execution, not generic consulting."
  }
];

export default function SolutionSection() {
  return (
    <section id="solution" className="bg-background">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <div className="max-w-4xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
            The Solution Isn't More Effort. It's a Proven Blueprint for Value.
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            We don't sell our time; we provide a complete, done-with-you system designed to turn your company into a high-performance cash machine that can thrive without you, giving you more money, peace, and stability.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="text-left shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="mb-4">
                  <feature.icon className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
                <CardDescription className="pt-2 text-base">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        <div className="mt-16 text-center">
            <h3 className="text-2xl font-semibold mb-4">Ready to take meaningful action?</h3>
            <Button asChild size="lg" className="text-lg px-8 py-6">
                <Link href="#work-with-us">Get Your Blueprint Now</Link>
            </Button>
        </div>
      </div>
    </section>
  )
}