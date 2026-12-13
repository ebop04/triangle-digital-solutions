"use client";

import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { mainNavigation } from "@/data/navigation";
import { serviceDivisions } from "@/data/services";
import { useLanguage } from "@/context/LanguageContext";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative border-t border-white/10 bg-brand-dark/45 backdrop-blur-md text-brand-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent"
      />
      <Container size="wide" className="py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <Link href="/" className="w-fit">
              <BrandLogo variant="dark" size="md" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-brand-muted">
              {t.footer.description}
            </p>
            <p className="font-heading text-xs uppercase tracking-[0.16em] text-brand-gold-light">
              &ldquo;{t.hero.slogan}&rdquo;
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-white mb-5">
              {t.footer.navHeading}
            </h3>
            <ul className="flex flex-col gap-3">
              {mainNavigation.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-sm text-brand-muted hover:text-brand-gold-light transition-colors"
                  >
                    {t.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Five Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-white mb-5">
              {t.footer.servicesHeading}
            </h3>
            <ul className="flex flex-col gap-3">
              {serviceDivisions.map((service) => (
                <li key={service.key}>
                  <Link
                    href={service.slug}
                    className="text-sm text-brand-muted hover:text-brand-gold-light transition-colors"
                  >
                    <span className="font-heading text-xs text-brand-gold mr-2">
                      {service.number}
                    </span>
                    {t.services.items[service.key].title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Placeholders */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <div>
              <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-white mb-5">
                {t.footer.contactHeading}
              </h3>
              <ul className="flex flex-col gap-3 text-sm text-brand-muted">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-brand-gold-light shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-brand-white">
                      {t.footer.locationLabel}:
                    </strong>{" "}
                    {t.footer.locationValue}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 text-brand-gold-light shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-brand-white">
                      {t.footer.emailLabel}:
                    </strong>{" "}
                    <a
                      href={`mailto:${t.footer.emailValue}`}
                      className="break-words transition-colors hover:text-brand-gold-light"
                    >
                      {t.footer.emailValue}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-brand-gold-light shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-brand-white">
                      {t.footer.phoneLabel}:
                    </strong>{" "}
                    <a
                      href={`tel:${t.footer.phoneValue.replace(/\s+/g, "")}`}
                      className="transition-colors hover:text-brand-gold-light"
                    >
                      {t.footer.phoneValue}
                    </a>
                  </span>
                </li>
              </ul>
            </div>

            <div className="border-t border-white/10 pt-4">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-white mb-2">
                {t.footer.socialHeading}
              </p>
              <div className="mt-3 flex items-center gap-3">
                <a
                  href="https://t.me/+251926126231"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="inline-flex h-9 w-9 items-center justify-center transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark active:scale-95 motion-reduce:transition-none"
                >
                  <svg
                    viewBox="0 0 240 240"
                    aria-hidden="true"
                    focusable="false"
                    className="h-6 w-6"
                  >
                    <defs>
                      <linearGradient
                        id="telegram-gradient"
                        x1="120"
                        y1="240"
                        x2="120"
                        y2="0"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0" stopColor="#1d93d2" />
                        <stop offset="1" stopColor="#38b0e3" />
                      </linearGradient>
                    </defs>
                    <circle cx="120" cy="120" r="120" fill="url(#telegram-gradient)" />
                    <path
                      d="M81.229,128.772l14.237,39.406s1.78,3.687,3.686,3.687,30.255-29.492,30.255-29.492l31.525-60.89L81.737,118.6Z"
                      fill="#c8daea"
                    />
                    <path
                      d="M100.106,138.878l-2.733,29.046s-1.144,8.9,7.754,0,17.415-15.763,17.415-15.763"
                      fill="#a9c6d8"
                    />
                    <path
                      d="M81.486,130.178,52.2,120.636s-3.5-1.42-2.373-4.64c.232-.664.7-1.229,2.1-2.2,6.489-4.523,120.106-45.36,120.106-45.36s3.208-1.081,5.1-.362a2.766,2.766,0,0,1,1.885,2.055,9.357,9.357,0,0,1,.254,2.585c-.009.752-.1,1.449-.169,2.542-.692,11.165-21.4,94.493-21.4,94.493s-1.239,4.876-5.678,5.043A8.13,8.13,0,0,1,146.1,172.5c-8.711-7.493-38.819-27.727-45.472-32.177a1.27,1.27,0,0,1-.546-.9c-.093-.469.417-1.05.417-1.05s52.426-46.6,53.821-51.492c.108-.379-.3-.566-.848-.4-3.482,1.281-63.844,39.4-70.506,43.607A3.21,3.21,0,0,1,81.486,130.178Z"
                      fill="#fff"
                    />
                  </svg>
                </a>
                <a
                  href="https://wa.me/251926126231"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex h-9 w-9 items-center justify-center transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark active:scale-95 motion-reduce:transition-none"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    focusable="false"
                    className="h-6 w-6"
                  >
                    <rect width="24" height="24" rx="5.4" fill="#25D366" />
                    <g transform="translate(4 4) scale(0.6667)">
                      <path
                        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
                        fill="#FFFFFF"
                      />
                    </g>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-brand-muted">
          <p>{t.footer.copyright}</p>
          <p className="font-heading tracking-wider uppercase text-brand-silver/70">
            {t.hero.baseLabel}
          </p>
        </div>
      </Container>
    </footer>
  );
}
