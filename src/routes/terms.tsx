import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, type LegalSection } from "@/components/landing/LegalPage";
import { pageHead } from "@/lib/seo";

// TODO(Michael): Confirm how existing legacy credit buyers are honoured after moving to monthly plans.
const SECTIONS: readonly LegalSection[] = [
  {
    title: "1. Acceptance of Terms",
    body: (
      <>
        <p>
          By accessing or using the Omni Target platform (accessible at app.omnitarget.co) and our
          website, you agree to be bound by these Terms of Service with Omni Target LTD. If you do
          not agree to these terms, do not access the website or use our services.
        </p>
      </>
    ),
  },
  {
    title: "2. Description of Service",
    body: (
      <>
        <p>
          Omni Target is a pre-spend analysis tool for Shopify stores operated by Omni Target LTD.
          By connecting your Shopify store, Omni Target reads your order history, product catalog,
          stock, and return records to generate Meta campaign briefs. Each brief recommends the
          product to advertise first, checks stock, margin, and return risks, and provides ad copy,
          three angles to test, targeting guidance, and a starting daily budget. When you connect
          your Meta ad account, Omni Target pushes the campaign to your Meta Ads Manager as a draft.
          Draft only. You launch. Nothing spends until you turn it on. Omni Target never activates
          campaigns or spends ad budget on your behalf. All ad creative, activation, budget
          decisions, and results remain your sole responsibility.
        </p>
      </>
    ),
  },
  {
    title: "3. Account Registration",
    body: (
      <>
        <p>
          To use our platform, you must connect your Shopify store and register an account. You
          agree to provide accurate, current, and complete information and keep it updated. You are
          responsible for keeping your credentials safe and for all activity under your account.
        </p>
      </>
    ),
  },
  {
    title: "4. Use of AI Features and Content",
    body: (
      <>
        <p>
          Our platform uses artificial intelligence to help draft ad copy, creative angles, and
          budget suggestions. While we aim for useful recommendations, AI output can be incomplete
          or unsuitable for your store. Omni Target LTD does not guarantee the accuracy of any
          product pick, copy line, or budget calculation, and makes no promise regarding ad
          performance or sales outcomes. You are responsible for reviewing every draft before
          turning on any campaign.
        </p>
      </>
    ),
  },
  {
    title: "5. User Data and Intellectual Property",
    body: (
      <>
        <p>
          You keep all rights to your store data and assets. By using our service, you grant Omni
          Target LTD a worldwide, non-exclusive license to host and process this data to provide the
          service to you, and to use aggregated and anonymized metrics to improve our models and
          product. We never sell your identifiable data to third parties. Omni Target LTD retains
          all intellectual property rights to the platform, software, and underlying models.
        </p>
      </>
    ),
  },
  {
    title: "6. Fees, Free Trial, and Monthly Billing",
    body: (
      <>
        <p>
          Omni Target offers monthly subscription plans (Launch at $18/month for 5 briefs, Growth at
          $39/month for 15 briefs, and Scale at $79/month for 40 briefs), each starting with a 7 day
          free trial that includes 1 brief and 1 draft push. Full monthly brief limits start after
          the trial converts. Cancel before day 7 and you pay nothing. Subscriptions are billed
          monthly in USD ($) through Shopify Billing on your Shopify invoice, plus any applicable
          taxes calculated and collected by Shopify. You can cancel anytime in Shopify and keep
          access until the end of the paid month. Unused briefs do not roll over and reset each
          month. Ad spend is not included; you pay Meta directly for ads. Drafts already pushed stay
          in your Meta Ads Manager if you cancel. Except where required by law, paid monthly fees
          are non-refundable.
        </p>
      </>
    ),
  },
  {
    title: "7. Limitation of Liability",
    body: (
      <>
        <p>
          To the maximum extent permitted by law, in no event shall Omni Target LTD, its directors,
          employees, or partners be liable for any indirect, incidental, special, consequential, or
          punitive damages, including loss of profits, data, use, goodwill, or other intangible
          losses, resulting from your use of the service or any brief output. Omni Target LTD&apos;s
          total aggregate liability arising out of or relating to these Terms or the service shall
          not exceed the amount you paid to Omni Target LTD in the twelve (12) months preceding the
          claim.
        </p>
      </>
    ),
  },
  {
    title: "8. Disclaimer of Warranties",
    body: (
      <>
        <p>
          The service is provided &quot;as is&quot; and &quot;as available,&quot; without warranties
          of any kind, whether express or implied, including implied warranties of merchantability,
          fitness for a particular purpose, and non-infringement. We do not warrant that the service
          will be uninterrupted, error-free, or that any Campaign Brief will achieve a specific
          result.
        </p>
      </>
    ),
  },
  {
    title: "9. Indemnification",
    body: (
      <>
        <p>
          You agree to indemnify and hold harmless Omni Target LTD, its directors, employees, and
          partners from any claims, damages, losses, or expenses (including reasonable legal fees)
          arising out of your use of the service, your violation of these Terms, or your violation
          of third-party rights or advertising platform policies.
        </p>
      </>
    ),
  },
  {
    title: "10. Modifications to the Service",
    body: (
      <>
        <p>
          We may modify or discontinue parts of the service from time to time, and for paying
          customers we will provide reasonable notice of any change that materially reduces core
          functionality. We are not liable to you or any third party for any modification, price
          change, suspension, or discontinuance, except as required by law.
        </p>
      </>
    ),
  },
  {
    title: "11. Term and Termination",
    body: (
      <>
        <p>
          These Terms remain in effect until terminated by either party. We may suspend or terminate
          your account for breach of these Terms. Upon termination, your right to use the service
          ends immediately; Sections 5 (as to already-processed aggregated data), 7, 8, 9, and 12
          survive termination. You may uninstall the App or request deletion of your data upon
          termination, subject to applicable law.
        </p>
      </>
    ),
  },
  {
    title: "12. Governing Law",
    body: (
      <>
        <p>
          These Terms are governed by and construed in accordance with the laws of the jurisdiction
          in which Omni Target LTD is registered, without regard to conflict-of-law principles.
          Disputes arising out of or relating to these Terms shall be resolved in the competent
          courts of that jurisdiction, except where mandatory local merchant or consumer protection
          laws provide otherwise.
        </p>
      </>
    ),
  },
  {
    title: "13. Contact Information",
    body: (
      <>
        <p>
          Questions about these Terms of Service can be sent to Omni Target LTD at{" "}
          <a href="mailto:hello@omnitarget.co">hello@omnitarget.co</a>.
        </p>
      </>
    ),
  },
];

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead({
      title: "Terms of Service | Omni Target",
      description: "The terms that apply when you use Omni Target and omnitarget.co.",
      path: "/terms",
    }),
  component: TermsPage,
});

function TermsPage() {
  return <LegalPage title="Terms of Service" updated="December 25, 2026" sections={SECTIONS} />;
}
