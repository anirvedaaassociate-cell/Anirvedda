import type { Metadata } from "next";
import { LegalPageLayout, LegalSection } from "@/components/legal/legal-page-layout";
import { CONTACT, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_NAME} collects, uses, and protects information submitted through this website.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" updated="25 September 2026">
      <LegalSection title="Information We Collect">
        <p>We collect information that you voluntarily provide when using the forms on this Website:</p>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="font-medium text-primary-dark">Contact Form</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Full name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Subject</li>
              <li>Message</li>
            </ul>
          </div>
          <div>
            <p className="font-medium text-primary-dark">Get a Quote Form</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Full name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>City</li>
              <li>Service preference</li>
              <li>Investment range</li>
            </ul>
          </div>
        </div>
      </LegalSection>

      <LegalSection title="How We Use Your Information">
        <p>Information submitted through these forms is used to:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Respond to your inquiry or quote request</li>
          <li>Communicate with you about our services via email or phone</li>
          <li>Maintain a record of client and prospect communications</li>
        </ul>
        <p>We do not sell or rent your personal information to third parties.</p>
      </LegalSection>

      <LegalSection title="Data Storage">
        <p>
          Submissions are stored securely in our database, hosted on Supabase. Access to stored
          submissions is restricted to authorized personnel through server-side systems; submitted
          data is never exposed through any public-facing API.
        </p>
      </LegalSection>

      <LegalSection title="Email Communications">
        <p>
          When you submit a form, we use Resend, a transactional email service, to send an internal
          notification to our team and a confirmation email to the address you provided. These emails
          contain the information you submitted so that our team can respond appropriately.
        </p>
      </LegalSection>

      <LegalSection title="Data Security">
        <p>
          We take reasonable technical and organizational measures to protect the information you
          submit, including server-side validation, restricted database access, and secure
          transmission of data. No method of electronic storage or transmission is completely secure,
          and we cannot guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection title="Data Retention">
        <p>
          We retain submitted information for as long as necessary to respond to your inquiry, maintain
          business records, and comply with applicable legal obligations.
        </p>
      </LegalSection>

      <LegalSection title="Third-Party Services">
        <p>
          We rely on trusted third-party providers — Supabase for database storage and Resend for email
          delivery — to operate the Website&apos;s forms. These providers process data on our behalf
          and are expected to maintain appropriate security and confidentiality standards.
        </p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          This Website does not currently use tracking or advertising cookies. Should this change in
          the future, this policy will be updated accordingly.
        </p>
      </LegalSection>

      <LegalSection title="Your Rights">
        <p>
          You may request access to, correction of, or deletion of the personal information you have
          submitted to us by contacting us using the details below.
        </p>
      </LegalSection>

      <LegalSection title="Policy Updates">
        <p>
          We may update this Privacy Policy from time to time. Changes will be posted on this page
          along with a revised &quot;Last updated&quot; date.
        </p>
      </LegalSection>

      <LegalSection title="Contact Information">
        <p>
          For any questions about this Privacy Policy or how your information is handled, please
          contact us at{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-primary underline">
            {CONTACT.email}
          </a>{" "}
          or {CONTACT.phone}.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
