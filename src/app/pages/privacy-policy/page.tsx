import type { Metadata } from "next";
import { InfoPage } from "@/components/ui/InfoPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What information this website handles, why, and the choices you have.",
  alternates: { canonical: "/pages/privacy-policy" },
};

const linkClass = "font-medium text-ink underline underline-offset-4";

export default function PrivacyPolicyPage() {
  const email = (
    <a href={`mailto:${siteConfig.supportEmail}`} className={linkClass}>
      {siteConfig.supportEmail}
    </a>
  );

  return (
    <InfoPage
      crumb="Privacy policy"
      title="Privacy policy"
      intro={`How ${siteConfig.name} handles information on ${siteConfig.domain}.`}
      updated="Last updated December 2026"
      sections={[
        {
          heading: "Browsing the site",
          body: [
            "You can browse without an account. We do not run advertising or analytics trackers on this website.",
            "Your shopping bag and recently viewed products are saved in your own browser (local storage) so they are there when you come back. They are not sent to us. Clearing your browser data removes them.",
            "Like any website, our hosting provider may keep standard server logs, such as IP address, browser type and the pages requested, to run the site and keep it secure.",
          ],
        },
        {
          heading: "When you email us",
          body: [
            "If you write to us, including to ask for email updates or to ask about an order, we receive your email address and whatever you include. We use it to reply and to do what you asked.",
            "You can ask us to remove you from email updates, or to delete your messages, at any time.",
          ],
        },
        {
          heading: "Paying on our payment page",
          body: [
            "Some orders are paid on our secure payment page. Card and wallet details are typed into a form provided by Stripe and go directly to Stripe. They do not pass through or get stored on our servers.",
            "To show you the right amount and confirm your order, we read the payment reference, order number, amount and payment status from Stripe, and tell the store you bought from whether the payment went through. If that store passes your email address to Stripe, Stripe may use it to send a receipt.",
            <>
              Stripe processes your information under its own{" "}
              <a
                href="https://stripe.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                privacy policy
              </a>{" "}
              and may set cookies needed to prevent fraud. The payment form loads its typeface from
              Google Fonts.
            </>,
          ],
        },
        {
          heading: "Sharing",
          body: [
            "We do not sell your personal information. We share it only with the providers needed to run the site, take payments and answer you, or when the law requires it.",
          ],
        },
        {
          heading: "Your choices",
          body: [
            <>
              Depending on where you live, you may have the right to see, correct or delete
              information about you. Email {email} and we will help.
            </>,
          ],
        },
        {
          heading: "Changes",
          body: [
            "If what we collect changes, for example when online checkout opens, we will update this page and the date above.",
          ],
        },
      ]}
    />
  );
}
