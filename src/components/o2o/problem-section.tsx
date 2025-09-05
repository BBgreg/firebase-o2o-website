import { CheckCircle2, XCircle } from 'lucide-react';
import Image from 'next/image';

const painPoints = [
  "Feeling like you're the only one who can solve problems, stifling growth.",
  "Struggling with inconsistent cash flow and unpredictable profitability.",
  "Worried you won't get the maximum value when it's time to sell your legacy.",
  "Lacking a trusted peer to brainstorm with who truly understands your unique challenges.",
]

export default function ProblemSection() {
  return (
    <section id="problem" className="bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
              Your Business Runs You. It's Time for a Breakthrough.
            </h2>
            <p className="text-muted-foreground md:text-lg">
              You've built a successful business through sheer grit. But now, growth has plateaued. You're bogged down in daily operations, profitability is inconsistent, and you feel your company is running you, not the other way around. You know your business <em className="font-semibold text-foreground">should</em> be a valuable asset, but you lack the clear path to make it one. You didn't get into business to buy yourself a job.
            </p>
            <ul className="space-y-4">
              {painPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary mt-1 shrink-0" />
                  <span className="text-muted-foreground md:text-lg">{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center justify-center">
            <Image
                src="https://picsum.photos/500/500"
                alt="Abstract graphic representing frustration"
                width={400}
                height={400}
                className="rounded-lg shadow-2xl"
                data-ai-hint="abstract frustration"
              />
          </div>
        </div>
      </div>
    </section>
  )
}