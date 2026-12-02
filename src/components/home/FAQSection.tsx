'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    q: 'Who can register as a blood donor?',
    a: 'Healthy adults typically aged 18–65 who meet standard donation eligibility guidelines can register. Always follow medical advice from a certified blood bank before donating.',
  },
  {
    q: 'Is my phone number visible to everyone?',
    a: 'Your contact details appear only if you consent during registration. They are intended for people seeking donors in genuine need.',
  },
  {
    q: 'How quickly can I contact a donor?',
    a: 'Use Call Now or WhatsApp on any donor card. Available donors are sorted first so you can reach someone ready to help.',
  },
  {
    q: 'Does registering mean I must donate immediately?',
    a: 'No. Registration adds you to the community directory. You control your availability status and can update it anytime.',
  },
  {
    q: 'Which areas does this directory cover?',
    a: 'The directory focuses on North Kottachery, Kanhangad, and nearby villages and areas.',
  },
]

export function FAQSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-6 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
          FAQ
        </p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Common questions
        </h2>
      </div>

      <div className="rounded-2xl border border-border bg-white px-4 sm:px-6">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.q} value={`item-${index}`}>
              <AccordionTrigger>{faq.q}</AccordionTrigger>
              <AccordionContent>{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
