import { Globe, HardHat, Truck, Wrench } from "lucide-react";
import Image from "next/image";

const logos = [
  { name: "Manufacturing Today", hint: "gear industry" },
  { name: "Construction Weekly", hint: "crane construction" },
  { name: "Service Biz Daily", hint: "handshake deal" },
  { name: "Industrial Co", hint: "factory building" },
  { name: "Logistics Pro", hint: "truck highway" },
];

export default function SocialProof() {
  return (
    <section className="py-8 bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-8">
          <p className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
            Trusted by Owners In:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {logos.map((logo, index) => (
               <div key={index} className="flex items-center gap-2 grayscale opacity-60 hover:opacity-100 transition-opacity">
                <Image 
                  src={`https://picsum.photos/32/32?random=${index+1}`} 
                  alt={logo.name} 
                  width={24} 
                  height={24}
                  className="rounded-full"
                  data-ai-hint={logo.hint}
                />
                <span className="font-semibold text-sm">{logo.name}</span>
               </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
