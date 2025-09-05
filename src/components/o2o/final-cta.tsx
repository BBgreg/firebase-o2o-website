import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function FinalCta() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to Build Your Business Cash Machine?
          </h3>
          <p className="mt-4 text-lg text-primary-foreground/80">
            The next 3-5 years will determine your financial freedom. You can continue feeling stuck and overwhelmed, or you can take decisive action with a proven blueprint and experienced guides. Let us show you how to truly maximize your value.
          </p>
          <div className="mt-8">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="text-lg px-8 py-6 bg-white text-primary hover:bg-white/90"
            >
              <Link href="#contact-form">Ready to Take Meaningful Action? Let's Connect.</Link>
            </Button>
            <p className="mt-4 text-sm text-primary-foreground/70">
              Click to schedule your complimentary, no-obligation Right-Fit Call.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}