import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section id="home" className="relative w-full pt-20 pb-24 md:pt-28 md:pb-32 lg:pt-32 lg:pb-40 overflow-hidden">
       <Image
        src="https://picsum.photos/1920/1080?blur=10"
        alt="Blurred blueprint background"
        fill
        className="object-cover -z-10"
        quality={80}
        data-ai-hint="blueprint blur"
      />
      <div className="absolute inset-0 bg-background/70 -z-10" />

      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6 text-center">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl !leading-tight max-w-4xl text-foreground">
              Stop Running a High-Stress Job. Start Building a High-Value Asset.
            </h1>
            <p className="max-w-3xl text-foreground/80 md:text-xl">
              For owner-operators of $3M-$25M industrial and service businesses: Our <strong className="text-primary">Value Creation Sprint</strong> provides the tools and frameworks to identify high-impact activities, drive profitable growth, and maximize your business's value at exit. This is a proven, owner-to-owner blueprint.
            </p>
            <div className="flex flex-col gap-4 min-[400px]:flex-row justify-center pt-4">
              <Button asChild size="lg" className="text-lg px-8 py-6">
                <Link href="#work-with-us">Get Your Value Creation Blueprint</Link>
              </Button>
            </div>
             <Link href="#masterclass" className="text-sm font-medium text-primary hover:underline underline-offset-4 pt-2">
                Want to learn how to grow profitably? Watch our free masterclass.
            </Link>
        </div>
      </div>
    </section>
  );
}
