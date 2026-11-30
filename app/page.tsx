"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Call02Icon, FavouriteIcon, StarIcon } from "@hugeicons/core-free-icons";
import {
  SOLID_ARROW_RIGHT_ICON,
  SOLID_BRIEFCASE_ICON,
  SOLID_PLAN_ICON,
  SOLID_SETTLE_ICON,
  SOLID_UNDERSTAND_ICON,
} from "@/app/lib/solid-icons";
import FaqSection from "@/app/components/FaqSection";

const MIN_LOAN = 100_000;
const MAX_LOAN = 1_000_000;
const LOAN_STEP = 10_000;
const SETTLEMENT_RATE = 0.32;

const SAVINGS_BARS = [
  { heightClass: "h-[34%]", tintClass: "bg-[#1F5EFF]/50" },
  { heightClass: "h-[58%]", tintClass: "bg-[#1F5EFF]" },
  { heightClass: "h-full", tintClass: "bg-[#1F5EFF]" },
  { heightClass: "h-[50%]", tintClass: "bg-[#1F5EFF]" },
  { heightClass: "h-[75%]", tintClass: "bg-[#1F5EFF]" },
] as const;

const PROCESS_STEPS = [
  {
    step: "01",
    period: "Month 1",
    title: "Prepare your file",
    description: "We review your loans and build a custom settlement plan.",
    icon: SOLID_PLAN_ICON,
  },
  {
    step: "02",
    period: "Months 2–5",
    title: "Negotiate terms",
    description: "We talk to lenders and negotiate lower settlement offers.",
    icon: SOLID_UNDERSTAND_ICON,
  },
  {
    step: "03",
    period: "Around Month 6",
    title: "Settle & close",
    description: "You verify the lender's letter and pay directly to close.",
    icon: SOLID_SETTLE_ICON,
  },
] as const;

const ROLE_STEPS = [
  {
    num: "01",
    step: "Check",
    yourRole: "Share your loan details",
    ourRole: "Assess your eligibility",
  },
  {
    num: "02",
    step: "Plan",
    yourRole: "Choose a suitable plan",
    ourRole: "Prepare your settlement strategy",
  },
  {
    num: "03",
    step: "Contact",
    yourRole: "Stay informed",
    ourRole: "Communicate with lenders",
  },
  {
    num: "04",
    step: "Negotiate",
    yourRole: "Review and approve offers",
    ourRole: "Negotiate settlement terms",
  },
  {
    num: "05",
    step: "Close",
    yourRole: "Pay the lender directly",
    ourRole: "Verify settlement documentation",
  },
] as const;

const BANK_GUIDES = [
  {
    name: "HDFC Bank",
    logo: "/banks/hdfc.svg",
    description: "Understand HDFC loan settlement options and the process.",
  },
  {
    name: "State Bank of India",
    logo: "/banks/sbi.svg",
    description: "Learn about SBI loan settlement and available options.",
  },
  {
    name: "ICICI Bank",
    logo: "/banks/icici.svg",
    description:
      "Explore the loan settlement process and important considerations.",
  },
  {
    name: "Axis Bank",
    logo: "/banks/axis.svg",
    description: "Understand your loan settlement options with Axis Bank.",
  },
] as const;

const SETTLEMENT_DOCS = [
  { title: "Settlement Offer" },
  { title: "Waiver & Schedule" },
  { title: "Direct Bank Pay" },
  { title: "No-Dues Letter" },
] as const;

const DOCUMENT_CHECKS = [
  "Verified loan settlement records",
  "Actual lender-issued settlement letters",
  "Documented loan closure and waiver proofs",
] as const;

function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function Home() {
  const [personalLoan, setPersonalLoan] = useState(300_000);
  const [creditCardDues, setCreditCardDues] = useState(200_000);
  const [activeStep, setActiveStep] = useState(0);
  const [isStepPaused, setIsStepPaused] = useState(false);

  useEffect(() => {
    if (isStepPaused) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isStepPaused]);

  const totalDebt = personalLoan + creditCardDues;
  const amountToPay = Math.round(totalDebt * SETTLEMENT_RATE);
  const potentialSavings = totalDebt - amountToPay;

  const loanFields = [
    {
      id: "personal-loan",
      label: "Personal Loan",
      value: personalLoan,
      onChange: setPersonalLoan,
    },
    {
      id: "credit-card-dues",
      label: "Credit Card Dues",
      value: creditCardDues,
      onChange: setCreditCardDues,
    },
  ] as const;

  return (
    <main className="flex-1 bg-white text-zinc-950">
      <section
        id="get-started"
        className="overflow-x-clip bg-white py-5 sm:py-9 lg:py-14"
      >
        <div className="mx-auto grid max-w-8xl grid-cols-1 items-center gap-6 px-4 sm:gap-8 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="lg:col-span-6 lg:pr-4">
            <h1 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-zinc-950 sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
              What would you really pay to settle your loans?
            </h1>

            <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-zinc-600 sm:mt-5 sm:text-[17px] lg:max-w-2xl">
              Not the amount on your loan statement. The amount your lender may
              accept. Explore your settlement options with expert guidance.
            </p>

            <div className="mt-5 sm:mt-7">
              <Link
                href="#contact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-[#1F5EFF] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#174CE0] active:bg-[#1342C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5EFF] sm:h-12 sm:px-6 sm:text-[14.5px]"
              >
                <HugeiconsIcon
                  icon={Call02Icon}
                  size={16}
                  strokeWidth={1.2}
                  color="#FFFFFF"
                  fill="currentColor"
                  aria-hidden="true"
                />
                <span>Request a Callback</span>
              </Link>
            </div>

            <div className="mt-7 rounded-2xl bg-[#FAFAFA] px-4 py-3.5 sm:mt-10 sm:inline-block sm:px-5 sm:py-4">
              <p className="text-[12px] font-medium text-zinc-500">
                Trusted settlement support
              </p>
              <div className="mt-2.5 flex items-start gap-8 sm:gap-10">
                <div>
                  <p className="text-[22px] font-semibold leading-tight tracking-tight text-zinc-950 tabular-nums">
                    686
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-zinc-600">
                    Accounts settled
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-[22px] font-semibold leading-tight tracking-tight text-zinc-950 tabular-nums">
                      4.6/5
                    </p>
                    <HugeiconsIcon
                      icon={StarIcon}
                      size={17}
                      color="#1F5EFF"
                      fill="currentColor"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-0.5 text-[12.5px] text-zinc-600">
                    Customer rating
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:col-span-6 lg:block lg:pl-6">
            <div className="relative mx-auto w-full max-w-[520px] xl:max-w-[550px]">
              <div className="relative aspect-[10/11] w-full overflow-hidden rounded-[28px] bg-[#78AEFF]">
                <Image
                  src="/hero iamge.png"
                  alt="Legal advisor consulting with a SettleLoans client"
                  width={1122}
                  height={1402}
                  loading="eager"
                  sizes="(min-width: 1024px) 500px, 100vw"
                  className="h-full w-full object-cover object-bottom"
                />
              </div>

              <div className="flex flex-col justify-between rounded-2xl bg-[#FAFAFA] p-4 lg:absolute lg:bottom-[15%] lg:-left-12 lg:w-[205px]">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11.5px] font-medium text-zinc-500">
                      Median Settlement
                    </p>
                    <p className="mt-0.5 text-[18px] font-semibold tracking-tight text-zinc-950">
                      ~31–32%
                    </p>
                  </div>
                  <HugeiconsIcon
                    icon={SOLID_BRIEFCASE_ICON}
                    size={17}
                    className="shrink-0 text-[#1F5EFF]"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-3 flex h-11 items-end gap-2">
                  {SAVINGS_BARS.map((bar, index) => (
                    <span
                      key={index}
                      className={`flex-1 rounded-[5px] ${bar.heightClass} ${bar.tintClass}`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl bg-[#FAFAFA] px-4 py-4 lg:absolute lg:bottom-[6%] lg:-right-6 lg:min-w-[230px]">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1F5EFF] text-white">
                    <HugeiconsIcon
                      icon={FavouriteIcon}
                      size={14}
                      strokeWidth={1.2}
                      color="#FFFFFF"
                      fill="currentColor"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold leading-tight text-zinc-900">
                      Settle With Confidence
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-500">
                      We Handle Banks &amp; Calls
                    </p>
                  </div>
                </div>
                <p className="mt-2.5 text-[17px] font-semibold leading-snug tracking-tight text-zinc-950">
                  Pay Less. Live Debt-Free.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-8xl px-4 sm:mt-8 sm:px-6 lg:hidden">
          <div className="overflow-hidden rounded-2xl bg-[#78AEFF]">
            <Image
              src="/heromobile.png"
              alt="Legal advisor consulting with a SettleLoans client"
              width={2048}
              height={768}
              loading="eager"
              sizes="100vw"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        <div className="mx-auto mt-5 max-w-8xl px-4 sm:mt-8 sm:px-6 lg:mt-14 lg:px-8">
          <div className="rounded-2xl bg-[#FAFAFA] p-4 sm:p-6 lg:p-7">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:items-center md:gap-8">
              {loanFields.map((field) => {
                const progress =
                  ((field.value - MIN_LOAN) / (MAX_LOAN - MIN_LOAN)) * 100;

                return (
                  <div
                    key={field.id}
                    className="flex flex-col justify-center gap-2"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <label
                        htmlFor={field.id}
                        className="text-[13px] font-medium text-zinc-600"
                      >
                        {field.label}
                      </label>
                      <span className="text-[15.5px] font-semibold tracking-tight text-zinc-950 tabular-nums sm:text-[16px]">
                        {formatInr(field.value)}
                      </span>
                    </div>

                    <input
                      id={field.id}
                      type="range"
                      min={MIN_LOAN}
                      max={MAX_LOAN}
                      step={LOAN_STEP}
                      value={field.value}
                      onChange={(e) => field.onChange(Number(e.target.value))}
                      aria-valuetext={formatInr(field.value)}
                      style={{
                        background: `linear-gradient(to right, #1F5EFF ${progress}%, #E4E4E7 ${progress}%)`,
                      }}
                      className="loan-slider w-full"
                    />

                    <div className="flex items-center justify-between text-[11px] text-zinc-400">
                      <span>₹1 Lakh</span>
                      <span>₹10 Lakh</span>
                    </div>
                  </div>
                );
              })}

              <div className="flex items-center justify-between gap-3 pt-1 md:flex-col md:items-stretch md:justify-center md:gap-1 md:pt-0">
                <div>
                  <p className="text-[13px] font-medium text-zinc-600">
                    Estimated Amount You Pay
                  </p>
                  <p className="text-[11.5px] text-zinc-500 tabular-nums md:hidden">
                    32% of {formatInr(totalDebt)} debt
                  </p>
                </div>
                <div className="text-right md:text-left">
                  <p className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-[#1F5EFF] tabular-nums sm:text-[24px]">
                    {formatInr(amountToPay)}
                  </p>
                  <p className="text-[11.5px] text-zinc-500 tabular-nums sm:text-[12px]">
                    <span className="hidden md:inline">
                      32% of {formatInr(totalDebt)} debt ·{" "}
                    </span>
                    Save {formatInr(potentialSavings)}
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-zinc-500">
              Estimate uses a ~32% historical median. Actual lender offers vary;
              fees excluded.
            </p>
          </div>
        </div>
      </section>

      <section id="features" className="bg-white py-14 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold leading-[1.14] tracking-[-0.025em] text-zinc-950 sm:text-4xl lg:text-[42px]">
              Good settlements take the right timing.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-zinc-600 sm:text-[16.5px]">
              Three simple steps over 4–8 months to close your loans.
            </p>
          </div>

          <div
            onMouseEnter={() => setIsStepPaused(true)}
            onMouseLeave={() => setIsStepPaused(false)}
          >
            <div className="relative mt-10 hidden h-6 lg:grid lg:grid-cols-3 lg:gap-5">
              <div
                className="pointer-events-none absolute inset-y-0 left-[calc((100%-40px)/6)] right-[calc((100%-40px)/6)] flex items-center"
                aria-hidden="true"
              >
                <div className="h-[2px] w-full overflow-hidden rounded-full bg-zinc-200">
                  <div
                    className="h-full bg-[#1F5EFF] transition-all duration-500 ease-out"
                    style={{
                      width: `${(activeStep / (PROCESS_STEPS.length - 1)) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {PROCESS_STEPS.map((item, index) => {
                const isActive = index === activeStep;
                const isCompleted = index < activeStep;

                return (
                  <div
                    key={item.step}
                    className="relative z-10 flex items-center justify-center"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveStep(index)}
                      aria-label={`Step ${item.step}: ${item.title}`}
                      aria-pressed={isActive}
                      className="relative flex h-6 w-6 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5EFF]"
                    >
                      {isActive && (
                        <span
                          className="motion-safe:animate-ping absolute inset-0 rounded-full bg-[#1F5EFF]/30"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`relative flex items-center justify-center rounded-full transition-all duration-300 ${
                          isActive
                            ? "h-5 w-5 bg-[#1F5EFF]/15"
                            : "h-4 w-4 bg-white"
                        }`}
                      >
                        <span
                          className={`rounded-full transition-all duration-300 ${
                            isActive
                              ? "h-2.5 w-2.5 bg-[#1F5EFF]"
                              : isCompleted
                                ? "h-2.5 w-2.5 bg-[#1F5EFF]"
                                : "h-2 w-2 bg-zinc-300"
                          }`}
                        />
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-5 lg:gap-5">
              {PROCESS_STEPS.map((item, index) => {
                const isActive = index === activeStep;

                return (
                  <div
                    key={item.step}
                    onMouseEnter={() => setActiveStep(index)}
                    onClick={() => setActiveStep(index)}
                    className="cursor-pointer rounded-2xl bg-[#FAFAFA] p-6 transition-colors duration-300 sm:p-8"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                          isActive
                            ? "bg-[#1F5EFF] text-white"
                            : "bg-white text-[#1F5EFF]"
                        }`}
                      >
                        <HugeiconsIcon
                          icon={item.icon}
                          size={18}
                          aria-hidden="true"
                        />
                      </span>

                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2.5 w-2.5 items-center justify-center lg:hidden">
                          {isActive && (
                            <span
                              className="motion-safe:animate-ping absolute inset-0 rounded-full bg-[#1F5EFF]/40"
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                              index <= activeStep
                                ? "bg-[#1F5EFF]"
                                : "bg-zinc-300"
                            }`}
                          />
                        </span>
                        <span
                          className={`text-[12px] font-medium tracking-[0.06em] uppercase tabular-nums transition-colors duration-300 ${
                            isActive ? "text-[#1F5EFF]" : "text-zinc-500"
                          }`}
                        >
                          {item.step} · {item.period}
                        </span>
                      </div>
                    </div>

                    <div className="mt-8">
                      <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-zinc-950 sm:text-[19px]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-zinc-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-1.5 px-1 sm:mt-10 md:flex-row md:items-baseline md:justify-between md:gap-8">
            <p className="text-[14px] text-zinc-600">
              <span className="font-semibold text-zinc-950 tabular-nums">
                4–8 Months
              </span>{" "}
              typical timeline · Patient negotiation beats rushing the first
              offer.
            </p>
            <p className="text-[12px] text-zinc-400 md:shrink-0">
              Results vary by case and lender.
            </p>
          </div>
        </div>
      </section>

      <section
        id="roles"
        className="bg-white pt-2 pb-12 sm:pt-6 sm:pb-16 lg:pt-6 lg:pb-24"
      >
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-zinc-950 sm:text-4xl lg:text-[42px]">
              Your role is simple. Here&apos;s how we support you.
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-zinc-600 sm:mt-3 sm:text-[16.5px]">
              We make the settlement journey easier by clearly dividing
              responsibilities between you and our team.
            </p>
          </div>

          <div className="mt-10 hidden rounded-3xl bg-[#FAFAFA] p-2.5 md:block lg:mt-12 lg:p-3">
            <table className="roles-table w-full text-left">
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="w-[24%] px-6 pt-3 pb-3.5 text-[12px] font-semibold tracking-[0.06em] text-zinc-500 uppercase lg:px-8"
                  >
                    Step
                  </th>
                  <th
                    scope="col"
                    className="w-[38%] px-6 pt-3 pb-3.5 text-[12px] font-semibold tracking-[0.06em] text-zinc-500 uppercase lg:px-8"
                  >
                    Your role
                  </th>
                  <th
                    scope="col"
                    className="w-[38%] px-6 pt-3 pb-3.5 text-[12px] font-semibold tracking-[0.06em] text-[#1F5EFF] uppercase lg:px-8"
                  >
                    Our role
                  </th>
                </tr>
              </thead>

              <tbody>
                {ROLE_STEPS.map((row) => (
                  <tr key={row.num} className="group">
                    <th
                      scope="row"
                      className="px-6 py-4 text-[15px] font-semibold text-zinc-950 transition-colors duration-200 group-first:rounded-tl-2xl group-last:rounded-bl-2xl group-odd:bg-white group-even:bg-[#FAFAFA] group-hover:bg-[#F4F4F5] lg:px-8 lg:py-5"
                    >
                      <span className="text-[#1F5EFF] tabular-nums">
                        {row.num}.
                      </span>{" "}
                      {row.step}
                    </th>
                    <td className="px-6 py-4 text-[15px] text-zinc-600 transition-colors duration-200 group-odd:bg-white group-even:bg-[#FAFAFA] group-hover:bg-[#F4F4F5] lg:px-8 lg:py-5">
                      {row.yourRole}
                    </td>
                    <td className="px-6 py-4 text-[15px] font-medium text-zinc-950 transition-colors duration-200 group-first:rounded-tr-2xl group-last:rounded-br-2xl group-odd:bg-white group-even:bg-[#FAFAFA] group-hover:bg-[#F4F4F5] lg:px-8 lg:py-5">
                      <span className="inline-flex items-start gap-2.5">
                        <HugeiconsIcon
                          icon={SOLID_SETTLE_ICON}
                          size={16}
                          className="mt-0.5 shrink-0 text-[#1F5EFF]"
                          aria-hidden="true"
                        />
                        <span>{row.ourRole}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 rounded-2xl bg-[#FAFAFA] p-1.5 md:hidden">
            <div className="grid grid-cols-2 gap-4 px-3 pt-1.5 pb-2">
              <p className="text-[11px] font-semibold tracking-[0.06em] text-zinc-500 uppercase">
                Your role
              </p>
              <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] text-[#1F5EFF] uppercase">
                <span>Our role</span>
                <HugeiconsIcon
                  icon={SOLID_SETTLE_ICON}
                  size={13}
                  className="shrink-0 text-[#1F5EFF]"
                  aria-hidden="true"
                />
              </p>
            </div>

            <div className="space-y-1">
              {ROLE_STEPS.map((row) => (
                <div
                  key={row.num}
                  className="rounded-xl px-3 py-2.5 odd:bg-white even:bg-[#FAFAFA]"
                >
                  <p className="text-[12px] font-semibold text-zinc-950">
                    <span className="text-[#1F5EFF] tabular-nums">
                      {row.num}.
                    </span>{" "}
                    {row.step}
                  </p>

                  <div className="mt-1 grid grid-cols-2 items-baseline gap-4">
                    <p className="text-[12.5px] leading-[1.35] text-zinc-600">
                      {row.yourRole}
                    </p>
                    <p className="text-[12.5px] font-medium leading-[1.35] text-zinc-950">
                      {row.ourRole}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="documents"
        className="bg-[#1F5EFF] py-14 text-white sm:py-16 lg:py-24"
      >
        <div className="mx-auto grid max-w-8xl grid-cols-1 items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="text-[26px] font-semibold leading-[1.14] tracking-[-0.025em] text-white sm:text-4xl lg:text-[40px]">
              Real Settlements. Real Paperwork. Real Relief.
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-white/90 sm:text-[16px]">
              Don&apos;t just take our word for it. Explore actual settlement
              documents and closure letters that demonstrate how we&apos;ve
              helped borrowers resolve their outstanding loans.
            </p>

            <ul className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
              {DOCUMENT_CHECKS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[13.5px] leading-snug text-white/95 sm:text-[14.5px]"
                >
                  <HugeiconsIcon
                    icon={SOLID_SETTLE_ICON}
                    size={16}
                    className="mt-0.5 shrink-0 text-white"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="doc-carousel-mask overflow-hidden">
              <div className="doc-carousel-track flex w-max">
                {[false, true].map((isDuplicate, groupIndex) => (
                  <div
                    key={groupIndex}
                    aria-hidden={isDuplicate || undefined}
                    className="flex shrink-0 gap-3.5 pr-3.5 sm:gap-5 sm:pr-5"
                  >
                    {SETTLEMENT_DOCS.map((doc) => (
                      <div
                        key={`${groupIndex}-${doc.title}`}
                        className="w-[152px] shrink-0 sm:w-[188px] lg:w-[208px]"
                      >
                        <div className="overflow-hidden rounded-xl bg-white">
                          <Image
                            src="/A4.png"
                            alt={isDuplicate ? "" : `${doc.title} document`}
                            width={1055}
                            height={1491}
                            sizes="(min-width: 1024px) 208px, (min-width: 640px) 188px, 152px"
                            className="h-auto w-full object-cover"
                          />
                        </div>
                        <p className="mt-2.5 text-[12px] font-medium text-white/90 sm:text-[13px]">
                          {doc.title}
                        </p>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="banks"
        className="bg-white py-14 sm:py-16 lg:py-24"
      >
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-zinc-950 sm:text-4xl lg:text-[42px]">
              Every bank is different. Know your settlement options.
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-zinc-600 sm:mt-3 sm:text-[16.5px]">
              Different lenders have different settlement processes and
              policies. Explore our bank-wise guides to understand what to
              expect and how to approach your loan settlement.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:mt-12 lg:grid-cols-3 lg:gap-5">
            {BANK_GUIDES.map((bank) => (
              <Link
                key={bank.name}
                href="#contact"
                className="flex flex-col justify-between rounded-2xl bg-[#FAFAFA] p-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5EFF] sm:p-6 lg:p-7"
              >
                <div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white p-1.5 sm:h-11 sm:w-11 sm:p-2">
                    <Image
                      src={bank.logo}
                      alt={`${bank.name} logo`}
                      width={32}
                      height={32}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <h3 className="mt-3 text-[14px] leading-snug font-semibold tracking-[-0.015em] text-zinc-950 sm:mt-6 sm:text-[18px]">
                    {bank.name}
                  </h3>
                  <p className="mt-1 text-[12px] leading-[1.4] text-zinc-600 sm:mt-2 sm:text-[14px] sm:leading-relaxed">
                    {bank.description}
                  </p>
                </div>

                <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#1F5EFF] sm:mt-6 sm:text-[13.5px]">
                  <span>Explore Guide</span>
                  <HugeiconsIcon
                    icon={SOLID_ARROW_RIGHT_ICON}
                    size={14}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}

            <div className="col-span-2 flex flex-col justify-between gap-4 rounded-2xl bg-[#FAFAFA] p-4 sm:flex-row sm:items-center sm:p-6 lg:col-span-2 lg:p-7">
              <div className="max-w-md">
                <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-zinc-950 sm:text-[18px]">
                  Banking with another lender?
                </h3>
                <p className="mt-1 text-[13px] leading-[1.45] text-zinc-600 sm:mt-1.5 sm:text-[14px]">
                  See settlement guides and lender policies across all major
                  banks.
                </p>
              </div>

              <Link
                href="#contact"
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-[10px] bg-[#1F5EFF] px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#174CE0] active:bg-[#1342C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5EFF] sm:h-11 sm:text-[14px]"
              >
                <span>Explore All Bank Guides</span>
                <HugeiconsIcon
                  icon={SOLID_ARROW_RIGHT_ICON}
                  size={15}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FaqSection />
    </main>
  );
}
