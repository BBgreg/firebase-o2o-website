import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative bg-card">
      <div className="container px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 text-center md:text-left">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
              Unlock Your Business's Full Potential
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              Asset Accelerator provides the tools and frameworks to identify high-impact activities, drive growth, and maximize your value at exit.
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center md:justify-start">
              <Button asChild size="lg">
                <Link href="#blueprint">Generate Blueprint</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-64 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-lg -rotate-3" />
            <div className="relative inset-0 bg-background/80 backdrop-blur-sm p-8 rounded-lg shadow-lg flex items-center justify-center h-full">
              <p className="text-2xl font-bold text-center text-primary-foreground bg-primary/80 p-6 rounded-md">
                "The secret of getting ahead is getting started."
                <span className="block text-lg font-normal mt-2">- Mark Twain</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
