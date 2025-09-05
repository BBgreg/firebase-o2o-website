import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const stories = [
  {
    client: "InnovateTech",
    result: "+40% EBITDA",
    description: "Implemented a strategic pricing model and operational efficiencies, resulting in a 40% increase in EBITDA over 18 months.",
    image: "https://picsum.photos/600/400?random=1",
    hint: "tech office",
    tags: ["SaaS", "Operational Efficiency"],
  },
  {
    client: "Legacy Manufacturing",
    result: "+25% Revenue",
    description: "Diversified product lines and entered two new international markets, leading to a 25% year-over-year revenue growth and a successful exit.",
    image: "https://picsum.photos/600/400?random=2",
    hint: "factory interior",
    tags: ["Manufacturing", "Market Expansion"],
  },
  {
    client: "HealthCo",
    result: "3x Valuation",
    description: "Restructured the organization and invested in key talent, tripling the company's valuation in just two years ahead of a major funding round.",
    image: "https://picsum.photos/600/400?random=3",
    hint: "healthcare professionals",
    tags: ["Healthcare", "Talent Acquisition"],
  },
];

export default function SuccessStories() {
  return (
    <section id="success" className="bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Client Success Stories
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-xl">
            See how we've helped businesses like yours achieve remarkable growth and value.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story, index) => (
            <Card key={index} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="relative h-48 w-full">
                <Image
                  src={story.image}
                  alt={`Success story for ${story.client}`}
                  fill
                  className="object-cover"
                  data-ai-hint={story.hint}
                />
              </div>
              <CardHeader>
                <CardTitle>{story.client}</CardTitle>
                <CardDescription className="text-primary font-bold text-lg">{story.result}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{story.description}</p>
              </CardContent>
              <CardFooter>
                <div className="flex flex-wrap gap-2">
                    {story.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
