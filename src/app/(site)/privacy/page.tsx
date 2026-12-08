import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How SupremeInsight collects, uses and protects your information.",
};

const sections: LegalSection[] = [
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <>
        <p>We collect only what we need to run the publication and respond to you:</p>
        <ul>
          <li>
            <strong>Newsletter.</strong> Your email address and the topics you choose when you subscribe.
          </li>
          <li>
            <strong>Contact messages.</strong> Your name, email address and the message you send through our contact page.
          </li>
          <li>
            <strong>Contributor pitches.</strong> The details you share on our Write for us form, such as your name, email, role, bio, pitch
            and links to your work. Phone number and location are optional.
          </li>
          <li>
            <strong>Reading statistics.</strong> When you read an article we record anonymous usage data: page views, how far you scroll,
            active reading time, link clicks, the referring website and your device type. This data is not linked to your name or email.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use your information",
    body: (
      <ul>
        <li>To send the newsletter emails you asked for, in the topics you chose.</li>
        <li>To reply to messages and review contributor pitches.</li>
        <li>To understand which stories are read and improve our coverage.</li>
        <li>To keep the site secure and prevent abuse.</li>
      </ul>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and local storage",
    body: (
      <>
        <p>
          We do not use advertising cookies or third-party tracking cookies. Your browser stores a small amount of information on your own
          device so the site can remember where you stopped reading an article. You can clear it at any time in your browser settings.
        </p>
        <p>Staff who sign in to manage the publication use a login cookie that keeps their session active.</p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Sharing your information",
    body: (
      <>
        <p>We do not sell, rent or trade your personal information.</p>
        <p>
          We use trusted service providers to host the site, store data and send email. They process information only on our behalf and
          under appropriate safeguards. We may disclose information if required by law.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        Newsletter details are kept until you unsubscribe. Contact messages and pitches are kept for as long as needed to respond and for
        our records, after which they are deleted. Reading statistics are kept in aggregate form.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights and choices",
    body: (
      <>
        <p>You can ask us to access, correct or delete the personal information we hold about you.</p>
        <p>
          Every newsletter email includes a one-click unsubscribe link. To make any other request,{" "}
          <Link href="/contact">contact us</Link>.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        We protect your information with access controls and encrypted connections. Only authorised staff can view subscriber lists,
        messages and pitches. No method of transmission over the internet is completely secure, but we work to protect your data.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: <p>SupremeInsight is intended for adults. We do not knowingly collect personal information from children under 16.</p>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: <p>We may update this policy from time to time. The date at the top of this page shows when it was last changed.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <p>
          SupremeInsight respects your privacy. This policy explains what information we collect when you read, subscribe, contact us or
          pitch a story, and how we use and protect it.
        </p>
      }
      sections={sections}
    />
  );
}
