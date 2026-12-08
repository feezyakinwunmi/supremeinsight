import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that apply when you use SupremeInsight.",
};

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Using this site",
    body: (
      <p>
        By using SupremeInsight you agree to these terms. If you do not agree, please do not use the site. We may update these terms, and
        continued use after a change means you accept the updated version.
      </p>
    ),
  },
  {
    id: "content",
    title: "Our content",
    body: (
      <>
        <p>
          Articles, images, graphics and design on this site belong to SupremeInsight or its contributors and are protected by copyright.
        </p>
        <p>
          You may read and share links to our articles and quote short passages with clear credit and a link to the original. You may not
          republish full articles, sell our content or present it as your own without written permission.
        </p>
      </>
    ),
  },
  {
    id: "opinion",
    title: "Opinion and information",
    body: (
      <>
        <p>
          Opinion and analysis pieces reflect the views of their authors and not necessarily those of SupremeInsight.
        </p>
        <p>
          Our content is for general information. It is not financial, legal, professional or pastoral advice for your situation. Please
          seek qualified advice before acting on anything you read.
        </p>
      </>
    ),
  },
  {
    id: "contributions",
    title: "Contributor submissions",
    body: (
      <>
        <p>
          When you pitch or submit work through our <Link href="/write-for-us">Write for us</Link> page, you confirm it is your own original
          work and does not infringe anyone else&apos;s rights.
        </p>
        <p>
          Submitting a pitch does not guarantee publication. If we accept a piece, we may edit it for length, clarity and style, and we will
          agree the terms of publication with you before it goes live.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>When using the site, you agree not to:</p>
        <ul>
          <li>Send spam, misleading information or unlawful content through our forms.</li>
          <li>Attempt to access areas of the site you are not authorised to use.</li>
          <li>Interfere with the security or normal operation of the site.</li>
          <li>Copy content in bulk using automated tools without permission.</li>
        </ul>
      </>
    ),
  },
  {
    id: "links",
    title: "Links to other websites",
    body: (
      <p>
        Our articles may link to other websites. We are not responsible for their content or practices, and a link does not mean we endorse
        them.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        We work hard to keep our reporting accurate and the site available, but we provide it as is. To the extent permitted by law,
        SupremeInsight is not liable for any loss arising from your use of the site or reliance on its content.
      </p>
    ),
  },
  {
    id: "privacy",
    title: "Privacy",
    body: (
      <p>
        Our <Link href="/privacy">Privacy Policy</Link> explains how we handle your personal information.
      </p>
    ),
  },
  {
    id: "corrections",
    title: "Corrections",
    body: (
      <p>
        If you believe something we published is inaccurate, please <Link href="/contact">contact us</Link> and choose
        &ldquo;Corrections&rdquo;. We review every request.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro={<p>These terms explain how you may use SupremeInsight, its content and its forms.</p>}
      sections={sections}
    />
  );
}
