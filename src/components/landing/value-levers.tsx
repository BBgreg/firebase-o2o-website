import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BarChart3, LineChart, Target, Users, Landmark, Handshake } from "lucide-react";

const valueLevers = [
  {
    icon: LineChart,
    title: "Revenue Growth & Mix",
    content: "Strategies to increase top-line revenue through market penetration, price optimization, and diversification of your product or service offerings.",
  },
  {
    icon: BarChart3,
    title: "Operating Margin Improvement",
    content: "Focus on enhancing profitability by streamlining operations, reducing costs, leveraging technology, and improving supply chain efficiency.",
  },
  {
    icon: Landmark,
    title: "Capital Efficiency",
    content: "Optimize the use of assets and working capital to improve cash flow and return on investment. This includes managing inventory, receivables, and payables effectively.",
  },
];

const businessDrivers = [
    {
      icon: Target,
      title: "Strategic Position",
      content: "Enhance your competitive advantage by strengthening your market position, brand reputation, and developing unique intellectual property.",
    },
    {
      icon: Users,
      title: "Talent & Organization",
      content: "Build a high-performing team and a scalable organizational structure. Attracting, developing, and retaining top talent is a key driver of long-term value.",
    },
    {
      icon: Handshake,
      title: "Customer Relationships",
      content: "Develop strong, loyal customer relationships. High customer retention rates, satisfaction, and recurring revenue streams are highly valued by investors.",
    },
];

export default function ValueLevers() {
  return (
    <section id="features" className="bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Maximize Your Value at Exit
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-xl">
            Understand the key levers and drivers that create sustainable business value.
          </p>
        </div>
        <div className="grid gap-12 md:grid-cols-2">
            <div>
                <h3 className="text-2xl font-semibold mb-4 text-center md:text-left">Value Creation Levers</h3>
                <Accordion type="single" collapsible className="w-full">
                    {valueLevers.map((lever, index) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                        <AccordionTrigger className="text-lg font-medium">
                            <lever.icon className="h-6 w-6 mr-3 text-primary" />
                            {lever.title}
                        </AccordionTrigger>
                        <AccordionContent className="text-base text-muted-foreground pl-11">
                            {lever.content}
                        </AccordionContent>
                    </AccordionItem>
                    ))}
                </Accordion>
            </div>
            <div>
                <h3 className="text-2xl font-semibold mb-4 text-center md:text-left">Business Drivers Framework</h3>
                <Accordion type="single" collapsible className="w-full">
                    {businessDrivers.map((driver, index) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                        <AccordionTrigger className="text-lg font-medium">
                            <driver.icon className="h-6 w-6 mr-3 text-primary" />
                            {driver.title}
                        </AccordionTrigger>
                        <AccordionContent className="text-base text-muted-foreground pl-11">
                            {driver.content}
                        </AccordionContent>
                    </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </div>
      </div>
    </section>
  );
}
