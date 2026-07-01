import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS, WHATSAPP_URL } from "@/lib/constants";
import { MessageCircle } from "lucide-react";

export default function FAQSection() {
  return (
    <section id="faq" className="relative section-pad">
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="label-eyebrow mb-4">
              <span className="h-px w-8 bg-[#CCFF00]" /> 10 · FAQ
            </p>
            <h2 className="display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.02] text-balance">
              Questions? <br />
              <span className="italic font-medium">We&apos;ve got you.</span>
            </h2>
            <p className="mt-6 text-white/60 text-base sm:text-lg leading-relaxed max-w-md">
              Can&apos;t find what you&apos;re looking for? Ping us on WhatsApp — we usually reply
              within minutes.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary mt-8"
              data-testid="faq-whatsapp-button"
            >
              <MessageCircle className="w-4 h-4" /> Chat With Us
            </a>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Accordion type="single" collapsible className="flex flex-col gap-3">
                {FAQS.map((item, i) => (
                  <AccordionItem
                    key={i}
                    value={`item-${i}`}
                    data-testid="faq-accordion-item"
                    className="glass rounded-2xl px-5 border-none"
                  >
                    <AccordionTrigger className="text-left text-base sm:text-lg font-medium text-white hover:no-underline hover:text-[#CCFF00] py-5">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-white/60 text-sm sm:text-base leading-relaxed pb-5">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
