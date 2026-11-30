import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Call02Icon } from "@hugeicons/core-free-icons";
import { SOLID_ARROW_RIGHT_ICON } from "@/app/lib/solid-icons";

const FOOTER_COLUMNS = [
  {
    title: "Navigation",
    links: [
      { label: "Home", href: "#get-started" },
      { label: "Process", href: "#features" },
      { label: "Your Role", href: "#roles" },
      { label: "Documents", href: "#documents" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Bank Guides",
    links: [
      { label: "HDFC Bank", href: "#banks" },
      { label: "State Bank of India", href: "#banks" },
      { label: "ICICI Bank", href: "#banks" },
      { label: "Axis Bank", href: "#banks" },
      { label: "All Bank Guides", href: "#banks" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Callback", href: "#get-started" },
      { label: "Calculator", href: "#get-started" },
      { label: "LinkedIn", href: "#contact" },
      { label: "Instagram", href: "#contact" },
      { label: "Facebook", href: "#contact" },
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="bg-[#FFFFFF] text-zinc-950">
      <div className="mx-auto max-w-8xl px-4 pt-12 pb-8 sm:px-6 sm:pt-16 sm:pb-10 lg:px-8 lg:pt-20 lg:pb-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-14">
          <div className="space-y-4 lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:space-y-5">
            <Link
              href="#get-started"
              className="inline-flex items-center gap-2.5 text-[15px] font-medium text-zinc-950 transition-colors hover:text-[#1F5EFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5EFF]"
            >
              <HugeiconsIcon
                icon={Call02Icon}
                size={16}
                color="#1F5EFF"
                fill="currentColor"
                aria-hidden="true"
              />
              <span>Request a Callback</span>
            </Link>

            <div>
              <a
                href="mailto:hello@settleloans.in"
                className="inline-flex items-center gap-2.5 text-[18px] font-semibold tracking-[-0.02em] text-zinc-950 transition-colors hover:text-[#1F5EFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5EFF] sm:text-[21px]"
              >
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1F5EFF] text-white"
                  aria-hidden="true"
                >
                  <HugeiconsIcon icon={SOLID_ARROW_RIGHT_ICON} size={13} />
                </span>
                <span>hello@settleloans.in</span>
              </a>
            </div>

            <p className="max-w-sm text-[13.5px] leading-relaxed text-zinc-600 sm:text-[14px]">
              Structured debt negotiation, lender-verified settlement letters, and
              direct bank closure designed to help borrowers settle with clarity.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 text-left sm:grid-cols-3 sm:gap-8 lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:grid-cols-[repeat(3,max-content)] lg:justify-self-end lg:gap-16 xl:gap-24">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="text-left">
                <h2 className="text-left text-[12.5px] font-medium text-zinc-500">
                  {column.title}
                </h2>
                <ul className="mt-3.5 space-y-2 text-left sm:mt-4 sm:space-y-2.5">
                  {column.links.map((item) => (
                    <li key={item.label} className="text-left">
                      <Link
                        href={item.href}
                        className="inline-block text-left text-[14px] font-normal text-zinc-950 transition-colors hover:text-[#1F5EFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5EFF] sm:text-[14.5px]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Link
            href="/"
            aria-label="SettleLoans home"
            className="inline-flex items-center gap-3 self-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5EFF] sm:gap-4 lg:col-span-12 lg:row-start-2 lg:justify-self-end lg:self-end"
          >
            <span className="block aspect-[126/110] w-12 shrink-0 overflow-hidden min-[375px]:w-14 sm:w-[84px] lg:w-[96px] xl:w-[106px]">
              <Image
                src="/settleloan.svg"
                alt=""
                width={126}
                height={140}
                unoptimized
                className="h-auto w-full brightness-0"
              />
            </span>
            <span className="whitespace-nowrap text-[38px] font-bold leading-none tracking-[-0.04em] text-zinc-950 min-[375px]:text-[46px] sm:text-[72px] lg:text-[88px] xl:text-[104px]">
              SettleLoans
            </span>
          </Link>
        </div>

        <p className="mt-10 text-center text-[12.5px] text-zinc-500 sm:mt-14 sm:text-[13px]">
          © 2026 SettleLoans. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
