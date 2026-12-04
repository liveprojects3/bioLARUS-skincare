import Link from "next/link";
import { cacheLife } from "next/cache";
import { SubscribeForm } from "@/components/layout/SubscribeForm";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass =
  "inline-block py-1.5 text-sm text-on-dark/70 transition-colors duration-200 hover:text-on-dark";

function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h2 className="meta mb-4 text-on-dark">{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Dark footer: email updates on top, then the wordmark and link columns. */
export function Footer() {
  return (
    <footer className="on-dark bg-ink pb-24 text-on-dark lg:pb-0">
      <Container className="pt-14 sm:pt-20">
        <div className="grid gap-8 pb-12 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <p className="display-md max-w-[18ch]">
              New formulas and routine notes, straight to your inbox
              <span className="dot">.</span>
            </p>
          </div>
          <SubscribeForm />
        </div>

        <div className="grid gap-12 py-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link href="/" aria-label={`${siteConfig.name}, home`} className="inline-block py-1">
              <Logo variant="light" sizes="300px" className="h-[21px] sm:h-[25px]" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-on-dark/65">
              {siteConfig.supportingLine}
            </p>
            <a href={`mailto:${siteConfig.supportEmail}`} className={`${linkClass} mt-2`}>
              {siteConfig.supportEmail}
            </a>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-7"
          >
            <LinkColumn title="Shop" links={siteConfig.shopLinks} />
            <LinkColumn title="Company" links={siteConfig.companyLinks} />
            <LinkColumn title="Support" links={siteConfig.supportLinks} />
            <LinkColumn title="Legal" links={siteConfig.legalLinks} />
          </nav>
        </div>

        {siteConfig.social.length > 0 && (
          <ul className="flex flex-wrap gap-x-6 pb-6">
            {siteConfig.social.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-col gap-2 py-6 text-[13px] text-on-dark/55 sm:flex-row sm:justify-between sm:gap-6">
          <p>
            &copy; <CopyrightYear /> {siteConfig.name}. All rights reserved.
          </p>
          <p>Skincare information on this site is general and is not medical advice.</p>
        </div>
      </Container>
    </footer>
  );
}
