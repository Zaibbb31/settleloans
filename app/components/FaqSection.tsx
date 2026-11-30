"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { SOLID_PLUS_ICON } from "@/app/lib/solid-icons";

const FAQ_ITEMS = [
  {
    question: "What loans can SettleLoans help settle?",
    answer:
      "We assist with unsecured debts such as personal loans and credit card dues when repayments become unmanageable.",
  },
  {
    question: "How much do settlements typically reduce my debt?",
    answer:
      "Historical median settlements have been around 31–32% of outstanding dues, though actual offers vary by lender and your financial situation.",
  },
  {
    question: "How long does the settlement process usually take?",
    answer:
      "Most loan settlements take 4–8 months, allowing time to prepare your file, review offers, and negotiate better terms.",
  },
  {
    question: "Do I pay SettleLoans or the lender directly?",
    answer:
      "You pay the agreed settlement amount directly to your lender after reviewing and verifying their official settlement letter.",
  },
  {
    question: "Will loan settlement impact my credit score?",
    answer:
      "Yes. Settling a loan for less than the full balance is recorded as settled on your credit report, which can temporarily lower your score.",
  },
  {
    question: "How do I check my eligibility and get started?",
    answer:
      "Request a callback or book a consultation to share your loan details. Our team will assess your options and outline next steps.",
  },
] as const;

export default function FaqSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-white pt-4 pb-16 sm:pt-8 sm:pb-20 lg:pt-6 lg:pb-24"
    >
      <div className="mx-auto grid max-w-8xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-8 lg:px-8">
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">    
          <h2 className="mt-3 max-w-sm text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] text-zinc-950 sm:text-4xl lg:text-[42px]">
            Your commonly asked questions
          </h2>
        </div>

        <div className="space-y-3 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:space-y-3.5">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openFaqIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div key={item.question} className="rounded-2xl bg-[#FAFAFA]">
                <button
                  id={buttonId}
                  type="button"
                  onClick={() =>
                    setOpenFaqIndex((prev) => (prev === index ? null : index))
                  }
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5EFF] sm:px-6 sm:py-5"
                >
                  <span className="text-[15.5px] font-medium leading-snug text-zinc-950 sm:text-[17px]">
                    {item.question}
                  </span>
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1F5EFF] text-white sm:h-8 sm:w-8"
                    aria-hidden="true"
                  >
                    <HugeiconsIcon
                      icon={SOLID_PLUS_ICON}
                      size={15}
                      className={`transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-[13.5px] leading-relaxed text-zinc-600 sm:px-6 sm:pb-6 sm:text-[14.5px]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="hidden lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:block lg:self-end">
          <div className="h-16 w-16 overflow-hidden rounded-2xl bg-[#78AEFF]">
            <Image
              src="/hero iamge.png"
              alt="SettleLoans consultation advisor"
              width={1122}
              height={1402}
              sizes="64px"
              className="h-full w-full origin-[22%_46%] scale-[1.95] object-cover"
            />
          </div>

          <div className="mt-3.5">
            <p className="text-[14px] font-medium text-zinc-950">
              Need Guidance?
            </p>
            <p className="text-[13.5px] text-zinc-500">
              Book a consultation
            </p>
          </div>

          <Link
            href="#contact"
            className="mt-4 inline-flex h-10 items-center justify-center rounded-[10px] bg-[#1F5EFF] px-6 text-[13.5px] font-medium text-white transition-colors hover:bg-[#174CE0] active:bg-[#1342C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5EFF] sm:h-11 sm:text-[14px]"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </section>
  );
}
