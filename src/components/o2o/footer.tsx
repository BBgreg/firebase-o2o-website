import Link from "next/link";
import { Linkedin, Briefcase } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row md:px-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
           <div className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                    Owner 2 Owner Partners © {new Date().getFullYear()}. All rights reserved.
                </p>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <nav className="flex gap-4 sm:gap-6 text-sm text-muted-foreground">
                <Link href="#" className="hover:text-foreground" prefetch={false}>
                    Privacy Policy
                </Link>
                <Link href="#" className="hover:text-foreground" prefetch={false}>
                    Terms of Service
                </Link>
            </nav>
             <div className="flex gap-3">
              <Link href="#" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5 text-muted-foreground hover:text-primary" />
              </Link>
            </div>
        </div>
      </div>
    </footer>
  );
}