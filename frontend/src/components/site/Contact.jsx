import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Clock, Navigation } from "lucide-react";
import {
  CONTACT,
  WHATSAPP_URL,
  CALL_URL,
  DIRECTIONS_URL,
  MAPS_EMBED_URL,
  BRAND,
} from "@/lib/constants";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative section-pad bg-[#080808] border-y border-white/5"
    >
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#0A0A0A] to-[#141414] border border-white/10 p-8 lg:p-10 flex flex-col"
          >
            <p className="label-eyebrow mb-4">
              <span className="h-px w-8 bg-[#CCFF00]" /> 11 · Visit Us
            </p>
            <h2 className="display text-4xl sm:text-5xl font-semibold text-white tracking-tight leading-[1.02]">
              Come <span className="italic font-medium">train with us.</span>
            </h2>

            <div className="mt-10 flex flex-col gap-6">
              <InfoRow icon={<MapPin className="w-4 h-4 text-[#CCFF00]" />} label="Address">
                <div className="text-white/80 leading-relaxed">
                  {BRAND.name}
                  <br />
                  {CONTACT.addressLines.map((l, i) => (
                    <span key={i}>
                      {l}
                      <br />
                    </span>
                  ))}
                </div>
              </InfoRow>

              <InfoRow icon={<Phone className="w-4 h-4 text-[#CCFF00]" />} label="Phone">
                <a
                  href={CALL_URL}
                  data-testid="contact-phone-link"
                  className="text-white hover:text-[#CCFF00] transition-colors text-lg font-medium"
                >
                  {CONTACT.phone}
                </a>
              </InfoRow>

              <InfoRow icon={<Clock className="w-4 h-4 text-[#CCFF00]" />} label="Hours">
                <div className="text-white/80">{CONTACT.timings}</div>
              </InfoRow>
            </div>

            <div className="mt-auto pt-8 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <a
                href={CALL_URL}
                data-testid="contact-call-button"
                className="btn-primary !py-3 !px-4 !text-xs"
              >
                <Phone className="w-3.5 h-3.5" /> Call Now
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                data-testid="contact-whatsapp-button"
                className="btn-secondary !py-3 !px-4 !text-xs"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
              </a>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noreferrer"
                data-testid="contact-directions-button"
                className="btn-secondary !py-3 !px-4 !text-xs"
              >
                <Navigation className="w-3.5 h-3.5" /> Directions
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="lg:col-span-7 rounded-3xl overflow-hidden border border-white/10 min-h-[420px] lg:min-h-full relative"
          >
            <iframe
              src={MAPS_EMBED_URL}
              width="100%"
              height="100%"
              style={{ minHeight: 420, filter: "invert(90%) hue-rotate(180deg) saturate(0.5) brightness(0.9)" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="WOW Fitness Gym location on Google Maps"
              data-testid="contact-map"
            />
            <div className="absolute top-4 left-4 glass rounded-full px-4 py-2 text-[10px] tracking-[0.25em] uppercase font-bold text-white">
              ISRO Layout · Bengaluru
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon, label, children }) {
  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-lg bg-[#CCFF00]/10 border border-[#CCFF00]/20 flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-[10px] tracking-[0.25em] uppercase text-white/40 font-semibold mb-1">
          {label}
        </div>
        {children}
      </div>
    </div>
  );
}
