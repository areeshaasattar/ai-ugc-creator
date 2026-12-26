import { Instagram, Linkedin, Youtube } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { TikTokIcon } from "@/components/ui/TikTokIcon";

const SOCIAL_LINK_CLASSES =
  "inline-flex h-10 w-10 items-center justify-center rounded-full text-cream/85 transition-[color,transform] duration-500 ease-lux hover:-translate-y-0.5 hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

export function Footer() {
  const { brand, footer, nav, social } = siteConfig;

  return (
    <footer className="relative overflow-hidden border-t border-line/70 bg-ink">
      <div className="shell relative flex flex-col items-center gap-6 py-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-8 lg:py-6 xl:py-7">
        {/* Brand */}
        <a
          href="#home"
          aria-label={`${brand.shortName} — back to top`}
          className="group inline-flex w-fit items-center gap-2.5 justify-self-center whitespace-nowrap rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-4 focus-visible:ring-offset-ink lg:justify-self-start"
        >
          <BrandMark className="h-[22px] w-[22px] text-gold-light transition-transform duration-700 ease-lux group-hover:rotate-90" />
          <span className="font-serif text-[14.5px] font-semibold uppercase leading-none tracking-[0.25em] text-cream transition-colors duration-300 group-hover:text-gold-light">
            {brand.name}
          </span>
        </a>

        {/* Footer navigation */}
        <nav aria-label="Footer" className="justify-self-center">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12.5px] text-cream/70 sm:gap-x-7 lg:gap-x-5 xl:gap-x-9 xl:text-[13px]">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative inline-block py-1 transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-center after:scale-x-0 after:bg-gold-light after:transition-transform after:duration-500 after:ease-lux hover:text-cream hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Social */}
        <ul className="flex items-center gap-1 justify-self-center lg:justify-self-end">
          <li>
            <a
              href={social.youtube.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${brand.shortName} on YouTube`}
              className={SOCIAL_LINK_CLASSES}
            >
              <Youtube aria-hidden="true" className="h-[19px] w-[19px]" strokeWidth={1.8} />
            </a>
          </li>
          <li>
            <a
              href={social.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${brand.shortName} on Instagram`}
              className={SOCIAL_LINK_CLASSES}
            >
              <Instagram aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </a>
          </li>
          <li>
            <a
              href={social.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${brand.shortName} on LinkedIn`}
              className={SOCIAL_LINK_CLASSES}
            >
              <Linkedin aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </a>
          </li>
          <li>
            <a
              href={social.tiktok.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${brand.shortName} on TikTok`}
              className={SOCIAL_LINK_CLASSES}
            >
              <TikTokIcon className="h-[16px] w-[16px]" />
            </a>
          </li>
        </ul>

        {/* Kept for assistive tech and search engines without adding a second visual footer row. */}
        <p className="sr-only">
          © {new Date().getFullYear()} {brand.shortName}. All rights reserved. {footer.note}
        </p>
      </div>
    </footer>
  );
}
