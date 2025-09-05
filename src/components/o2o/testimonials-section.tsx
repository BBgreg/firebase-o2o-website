import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent } from "../ui/card";

const testimonials = [
  {
    quote: "Before O2O Partners, we were stuck at $8M in revenue with shrinking margins. Within 18 months, their blueprint helped us streamline operations and focus on value creation, leading to a 40% increase in profitability and a clear path to a $20M+ valuation.",
    name: "John Carter",
    company: "Innovate Manufacturing",
    logoHint: "gear logo"
  },
  {
    quote: "I finally feel like I'm building an asset, not just running a chaotic job. The clarity and peer-level guidance from Greg and Dave are priceless. It's the first time I've had advisors who have actually lived my reality and helped me gain control and clarity.",
    name: "Sarah Jones",
    company: "Apex Construction",
    logoHint: "building logo"
  },
    {
    quote: "The financial frameworks alone were worth the entire investment. For the first time, I have true visibility into my cash flow and profitability drivers. It's completely changed how I run my business.",
    name: "Mike Rodriguez",
    company: "Dynamic Services Inc.",
    logoHint: "s-letter logo"
  }
];

export default function TestimonialsSection() {
  return (
    <section id="proof" className="bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
            Hear From Owners Who Maximized Their Value.
          </h2>
        </div>

        <Carousel
          opts={{ loop: true }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="border-l-4 border-tertiary shadow-lg">
                    <CardContent className="flex flex-col justify-center p-8 space-y-6">
                      <blockquote className="text-xl md:text-2xl font-medium leading-relaxed text-foreground">
                        “{testimonial.quote}”
                      </blockquote>
                      <div className="flex items-center gap-4">
                        <Image
                          src={`https://picsum.photos/40/40?random=logo${index}`}
                          alt={`${testimonial.company} logo`}
                          width={40}
                          height={40}
                          className="grayscale rounded-sm"
                          data-ai-hint={testimonial.logoHint}
                        />
                        <div className="text-sm">
                          <p className="font-semibold text-foreground">{testimonial.name}</p>
                          <p className="text-muted-foreground">Owner, {testimonial.company}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}