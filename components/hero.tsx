"use client";

import Link from "next/link";
import { buttonVariants } from "./ui/button";
import { User } from "@prisma/client";

interface HeroProps {
  currentUser: User | null;
}

const Hero = ({ currentUser }: HeroProps) => {
  return (
    <section className="flex min-h-[80dvh] items-center justify-center gap-12 px-5">
      <div className="flex flex-col gap-5 items-center justify-center space-y-6 text-center md:space-y-3 lg:flex-1 lg:text-left">
        <h1 className="text-3xl font-bold lg:text-5xl">Password Manager</h1>

        <p className="text-center w-full max-w-[700px] px-4 md:px-0 text-lg text-muted-foreground">
          Store, generate, and manage your passwords securely — all in one place. Create ultra-strong passwords tailored to your preferences, analyze password strength instantly, and keep every account protected with confidence. Built for modern security without the complexity.
        </p>

        <Link
          href={currentUser ? "/dashboard" : "/sign-in"}
          className={buttonVariants({
            size: "lg",
            className: "min-w-full md:min-w-0",
          })}
        >
          {currentUser ? "Go to Dashboard" : "Get Started"}
        </Link>
      </div>
    </section>
  );
};

export default Hero;
