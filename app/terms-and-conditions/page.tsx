import type { Metadata } from "next";
import { LegalPageLayout, LegalSection } from "@/components/legal/legal-page-layout";
import { CONTACT, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions governing the use of the ${SITE_NAME} website.`,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <LegalPageLayout title="Terms & Conditions" updated="25 September 2026">
      <LegalSection title="Introduction">
        <p>
          These Terms &amp; Conditions govern your use of the {SITE_NAME} website (the &quot;Website&quot;).
          By accessing or using the Website, you agree to be bound by these terms. If you do not agree
          with any part of these terms, please discontinue use of the Website.
        </p>
      </LegalSection>

      <LegalSection title="Website Usage">
        <p>
          The Website is provided for general informational purposes about {SITE_NAME} and the
          services it offers. You agree to use the Website only for lawful purposes and in a manner
          that does not infringe the rights of, or restrict or inhibit the use of, the Website by any
          third party.
        </p>
      </LegalSection>

      <LegalSection title="Information Accuracy">
        <p>
          We make reasonable efforts to ensure that information on the Website is accurate and current.
          However, we do not warrant that all content is complete, accurate, or up to date at all
          times, and information may be updated or changed without prior notice.
        </p>
      </LegalSection>

      <LegalSection title="Investment Information">
        <p>
          Content on the Website relating to investment products or services is provided for general
          informational purposes only and does not constitute personalized investment advice, a
          recommendation, or an offer to buy or sell any financial product. Personalized advice is
          provided only through direct engagement with our team, based on your specific circumstances.
        </p>
      </LegalSection>

      <LegalSection title="No Guarantee of Returns">
        <p>
          Investment products are subject to market risks. Past performance, where referenced, is not
          indicative of future results. Nothing on this Website should be construed as a guarantee or
          assurance of returns, profits, or investment outcomes.
        </p>
      </LegalSection>

      <LegalSection title="Third-Party Services">
        <p>
          The Website may reference or link to third-party service providers, including asset
          management companies, exchanges, or other financial institutions. We do not control and are
          not responsible for the content, accuracy, or practices of third-party services.
        </p>
      </LegalSection>

      <LegalSection title="Intellectual Property">
        <p>
          All content on the Website, including text, graphics, logos, and images, is the property of
          {" "}
          {SITE_NAME} or its licensors and is protected by applicable intellectual property laws. No
          content may be reproduced or used without prior written consent, except as permitted for
          personal, non-commercial use.
        </p>
      </LegalSection>

      <LegalSection title="Limitation of Liability">
        <p>
          To the fullest extent permitted by law, {SITE_NAME} shall not be liable for any direct,
          indirect, incidental, or consequential damages arising from your use of, or inability to use,
          the Website or reliance on any information contained on it.
        </p>
      </LegalSection>

      <LegalSection title="External Links">
        <p>
          The Website may contain links to external websites that are not operated by us. We have no
          control over the content and practices of these websites and accept no responsibility for
          them.
        </p>
      </LegalSection>

      <LegalSection title="Privacy">
        <p>
          Your use of the Website is also governed by our{" "}
          <a href="/privacy-policy" className="text-primary underline">
            Privacy Policy
          </a>
          , which explains how we collect, use, and protect information submitted through the Website.
        </p>
      </LegalSection>

      <LegalSection title="Changes to Terms">
        <p>
          We may revise these Terms &amp; Conditions from time to time. Updated terms will be posted on
          this page along with a revised &quot;Last updated&quot; date. Continued use of the Website
          after changes are posted constitutes acceptance of the updated terms.
        </p>
      </LegalSection>

      <LegalSection title="Governing Law">
        <p>
          These Terms &amp; Conditions are governed by the laws of India, and any disputes arising in
          connection with them shall be subject to the jurisdiction of the courts of Bangalore,
          Karnataka.
        </p>
      </LegalSection>

      <LegalSection title="Contact Information">
        <p>
          For any questions regarding these Terms &amp; Conditions, please contact us at{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-primary underline">
            {CONTACT.email}
          </a>{" "}
          or {CONTACT.phone}.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
