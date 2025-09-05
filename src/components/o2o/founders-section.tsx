import Image from "next/image";

const founders = [
  {
    name: "Greg Head",
    credentials: "Managed a family office acquiring businesses like yours. 100+ M&A transactions, expert in structuring deals and engineering maximum-value exits.",
    image: "https://picsum.photos/400/400?random=greg",
    hint: "male professional headshot"
  },
  {
    name: "Dave Mcfarland",
    credentials: "30+ years of hands-on operational experience. Scaled industrial businesses from the shop floor to successful acquisition, optimizing supply chains.",
    image: "https://picsum.photos/400/400?random=dave",
    hint: "male founder portrait"
  }
]

export default function FoundersSection() {
  return (
    <section id="about" className="bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
            Your Guides Have Been In Your Shoes, And Won.
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            We aren't career consultants. We are owners who built, scaled, and successfully sold our own businesses. We've navigated the same challenges, made the mistakes so you don't have to, and now we acquire and optimize businesses for a living. We bring a lifetime of living in the trenches relevant experience from Day One.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {founders.map((founder) => (
            <div key={founder.name} className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-6">
              <Image
                src={founder.image}
                alt={`Headshot of ${founder.name}`}
                width={160}
                height={160}
                className="rounded-full shadow-lg shrink-0"
                data-ai-hint={founder.hint}
              />
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-foreground">{founder.name}</h3>
                <p className="text-muted-foreground">{founder.credentials}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-12 text-center text-lg font-semibold text-foreground italic">
          Our credibility is in our proven outcomes, not our promises.
        </p>
      </div>
    </section>
  )
}