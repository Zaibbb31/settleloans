"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Call02Icon, Megaphone01Icon } from "@hugeicons/core-free-icons";
import {
  SOLID_CANCEL_CIRCLE_ICON,
  SOLID_CLOSE_ICON,
  SOLID_MENU_ICON,
} from "@/app/lib/solid-icons";

const PROMO_ROTATION_MS = 3000;

const PROMO_MESSAGES = [
  "Free Loan Settlement Consultation — Book Today",
  "Zero Upfront Fees Until Your Settlement Starts",
  "Reduce Unsecured Debt Burden by Up to 50%",
] as const;

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Blogs", href: "#blogs" },
  { label: "Pricing", href: "#pricing" },
] as const;

function CtaLink({
  className,
  onClick,
}: {
  className: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="#contact"
      onClick={onClick}
      className={`h-11 items-center justify-center gap-2 rounded-[10px] bg-[#1F5EFF] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#174CE0] active:bg-[#1342C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5EFF] ${className}`}
    >
      <HugeiconsIcon
        icon={Call02Icon}
        size={16}
        strokeWidth={1.2}
        color="#FFFFFF"
        fill="currentColor"
        aria-hidden="true"
      />
      <span>Book Consultation</span>
    </Link>
  );
}

export default function Navbar() {
  const [activePromoIndex, setActivePromoIndex] = useState(0);
  const [isPromoDismissed, setIsPromoDismissed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isPromoDismissed || PROMO_MESSAGES.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActivePromoIndex((prev) => (prev + 1) % PROMO_MESSAGES.length);
    }, PROMO_ROTATION_MS);

    return () => window.clearInterval(timer);
  }, [isPromoDismissed]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      {!isPromoDismissed && (
        <div className="bg-[#FAFAFA] text-zinc-900">
          <div className="mx-auto flex min-h-10 max-w-8xl items-center justify-center gap-2.5 px-4 py-2 text-center sm:px-6 lg:px-8">
            <HugeiconsIcon
              icon={Megaphone01Icon}
              size={17}
              strokeWidth={1.6}
              color="#1F5EFF"
              fill="currentColor"
              className="shrink-0 -rotate-12"
              aria-hidden="true"
            />
            <p
              key={activePromoIndex}
              aria-live="off"
              className="promo-enter text-[12.5px] font-normal tracking-[-0.01em] text-zinc-800 sm:text-[13.5px]"
            >
              {PROMO_MESSAGES[activePromoIndex]}
            </p>
            <button
              type="button"
              onClick={() => setIsPromoDismissed(true)}
              aria-label="Dismiss promotion banner"
              className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full p-0.5 text-zinc-500 transition-colors hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5EFF]"
            >
              <HugeiconsIcon
                icon={SOLID_CANCEL_CIRCLE_ICON}
                size={16}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      )}

      <nav
        aria-label="Main navigation"
        className="relative bg-white"
      >
        <div className="relative mx-auto flex h-[72px] max-w-8xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="SettleLoans home"
            className="flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5EFF]"
          >
            <Image
              src="/settleloan.svg"
              alt="SettleLoans"
              width={126}
              height={140}
              priority
              unoptimized
              className="h-[52px] w-auto brightness-0 sm:h-[56px]"
            />
          </Link>

          <ul className="hidden items-center gap-8 md:absolute md:left-1/2 md:flex md:-translate-x-1/2 lg:gap-10">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-[15px] font-normal text-zinc-700 transition-colors hover:text-[#000000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5EFF]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <CtaLink className="hidden sm:inline-flex" />

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-[#FAFAFA] text-zinc-700 transition-colors hover:bg-[#F0F0F0] hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5EFF] md:hidden"
            >
              <HugeiconsIcon
                icon={isMobileMenuOpen ? SOLID_CLOSE_ICON : SOLID_MENU_ICON}
                size={20}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div
            id="mobile-nav-menu"
            className="absolute top-full left-0 right-0 z-50 w-full bg-[#FAFAFA] px-4 pb-6 pt-3 md:hidden sm:px-6"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-[15px] font-normal text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-[#1F5EFF]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <CtaLink
              className="mt-3 flex w-full sm:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
          </div>
        )}
      </nav>
    </header>
  );
}
