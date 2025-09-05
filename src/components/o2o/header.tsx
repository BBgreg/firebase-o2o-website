"use client";

import { useState, useEffect } from 'react';
import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Briefcase } from "lucide-react";
import { cn } from '@/lib/utils';
import type { FC } from "react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#resources", label: "Resources" },
  { href: "#work-with-us", label: "Work With Us" },
  { href: "#proof", label: "Proof" },
  { href: "#about", label: "About" },
];

const Header: FC = () => {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full border-b border-transparent transition-all duration-300",
      hasScrolled ? "glassmorphic border-border/20" : ""
    )}>
      <div className="container flex h-16 max-w-screen-xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Briefcase className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg text-foreground">Owner 2 Owner Partners</span>
          </Link>
        </div>
        <nav className="hidden items-center gap-6 text-sm md:flex flex-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-medium text-foreground/70 transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center justify-end md:flex-1 md:w-auto w-full">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <Link href="/" className="mr-6 flex items-center space-x-2">
                <Briefcase className="h-6 w-6 text-primary" />
                <span className="font-bold">Owner 2 Owner Partners</span>
              </Link>
              <div className="mt-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-medium text-foreground/70 transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
          <Button asChild className="hidden md:flex" size="lg">
            <Link href="#work-with-us">Maximize My Value</Link>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
