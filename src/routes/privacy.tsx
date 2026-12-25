import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, type LegalSection } from "@/components/landing/LegalPage";
import { pageHead } from "@/lib/seo";

const SECTIONS: readonly LegalSection[] = [
  {
    title: "1. Introduction",
    body: (
      <>
        <p>
          Omni Target reads your Shopify orders to suggest which product to advertise first. Omni
          Target LTD (&quot;we,&quot; &quot;our,&quot; or &quot;the App&quot;) operates the Omni
          Target Shopify application. This Privacy Policy explains what data we read from Shopify,
          how we use your Meta ad account connection when you connect it, what we store, and how
          data is deleted when you uninstall the App.
        </p>
      </>
    ),
  },
  {
    title: "2. Information We Access via Shopify and Meta",
    body: (
      <>
        <p>
          Shopify access stays read only via Shopify&apos;s OAuth framework. We cannot change your
          store theme, products, orders, or inventory. Meta access is used only to create draft
          campaigns in the ad account you connect. Draft only. You launch. Nothing spends until you
          turn it on.
        </p>
        <ul>
          <li>
            <strong>Shopify Store and Account Data:</strong> Store name, store email, domain,
            currency, and Shopify access tokens required to maintain the store connection.
          </li>
          <li>
            <strong>Shopify Orders, Products, Stock, and Returns:</strong> A snapshot of your
            store&apos;s order history, product catalog, variant stock levels, recorded unit costs,
            and return or refund records. This includes customer linked order sequencing information
            (so we can separate first orders from repeat orders and check 60 day repeat rates) as
            recorded in your Shopify store.
          </li>
          <li>
            <strong>Meta Ad Account Data:</strong> When you connect a Meta ad account, we store the
            ad account ID, page or pixel IDs, and OAuth tokens strictly needed to push campaign
            briefs into your Meta Ads Manager as paused drafts. Omni Target never activates
            campaigns or spends ad budget on your behalf.
          </li>
          <li>
            <strong>Contact Information:</strong> Information you send us during account setup or
            support emails.
          </li>
        </ul>
        <p>
          We do not build standalone consumer profiles for resale, and we never sell customer or
          store data to third parties.
        </p>
      </>
    ),
  },
  {
    title: "3. How We Use Your Information",
    body: (
      <>
        <p>We process your store snapshot and Meta connection to:</p>
        <ul>
          <li>
            Find the best first product to advertise, run stock, margin, and return checks, and
            generate your Meta campaign briefs.
          </li>
          <li>
            Create draft campaigns in the Meta ad account you connect so you can add creative,
            review the budget, and launch when ready.
          </li>
          <li>Operate and maintain your merchant dashboard.</li>
          <li>
            Improve our internal models using aggregated and anonymized store metrics across our
            merchant base.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "4. Data Storage and Retention",
    body: (
      <>
        <p>
          Your store snapshot, including customer linked order history and product data, is stored
          in our database and refreshed each time your store reconnects or resyncs. This snapshot is
          retained from the time of connection until it is overwritten by a later sync or deleted
          upon uninstallation. It is not deleted immediately after each brief is generated. You can
          disconnect your Meta ad account at any time in settings; drafts already pushed stay in
          your Meta Ads Manager under your control.
        </p>
      </>
    ),
  },
  {
    title: "5. Shopify Mandatory Webhooks and Data Erasure",
    body: (
      <>
        <p>We comply with Shopify&apos;s Mandatory Privacy Webhooks:</p>
        <ul>
          <li>
            <strong>Shop Data Erasure (shop/redact):</strong> After uninstallation, your store
            snapshot and associated account data are deleted from our production database within 48
            hours of receiving Shopify&apos;s webhook.
          </li>
          <li>
            <strong>Customer Data Erasure (customers/redact):</strong> Any customer linked order
            data contained within your store snapshot is deleted as part of the erasure process
            above. We do not maintain separate individual customer profiles outside this snapshot.
          </li>
          <li>
            <strong>Customer Data Requests (customers/data_request):</strong> We will inform Shopify
            and cooperate with any merchant request regarding whether customer linked order data was
            processed in generating your Campaign Briefs.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "6. Third-Party Sharing",
    body: (
      <>
        <p>We do not sell your data. We share data only with:</p>
        <ul>
          <li>
            Infrastructure providers (database hosting and cloud compute) needed to run the App,
            bound by confidentiality and data processing agreements.
          </li>
          <li>
            Meta Platforms, strictly when you choose to push a draft campaign to the Meta ad account
            you connected.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "7. Security",
    body: (
      <>
        <p>
          We apply access controls and encryption provided by our infrastructure providers to
          protect stored data, including Shopify and Meta access tokens.
        </p>
      </>
    ),
  },
  {
    title: "8. Your Rights",
    body: (
      <>
        <p>
          Depending on your jurisdiction, you (or your customers, via you as data controller) may
          have rights to access, correct, or request deletion of data processed by the App. Requests
          can be made via Shopify&apos;s data request tools or by emailing{" "}
          <a href="mailto:hello@omnitarget.co">hello@omnitarget.co</a>.
        </p>
      </>
    ),
  },
  {
    title: "9. Changes to This Policy",
    body: (
      <>
        <p>
          We may update this Privacy Policy from time to time. Material changes will be shared via
          email or an in-app notice.
        </p>
      </>
    ),
  },
  {
    title: "10. Contact Us",
    body: (
      <>
        <p>
          For privacy or data access questions, contact Omni Target LTD at{" "}
          <a href="mailto:hello@omnitarget.co">hello@omnitarget.co</a>.
        </p>
      </>
    ),
  },
];

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      title: "Privacy Policy | Omni Target",
      description: "What Omni Target reads, stores, and deletes across Shopify and Meta.",
      path: "/privacy",
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return <LegalPage title="Privacy Policy" updated="December 25, 2026" sections={SECTIONS} />;
}
